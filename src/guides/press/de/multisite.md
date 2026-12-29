# Multisite

Multisite müssen Sie ausdrücklich einschalten. Ein Press-Prozess bedient dann alle registrierten Hostnamen und öffnet für jede Website eine eigene Anwendung. Benutzer, Anmeldungen, Sitzungen, Medien, Designs, Plugins, geplante Aufgaben und E-Mail gelten jeweils nur für diese Anwendung.

## Ein Netzwerk aktivieren

Halten Sie den laufenden Press-Prozess an und führen Sie dann diese Befehle mit seiner bestehenden Konfiguration aus.

```sh
press network enable --hostname one.localhost
press serve
```

`network enable` gibt den Schlüssel des Netzwerkeigentümers einmal aus. Halten Sie ihn geheim. Melden Sie sich mit diesem Schlüssel unter `/network/` auf dem Origin der ersten Website an. Datenbank, Datenverzeichnis und Benutzer der ersten Website bleiben unverändert. Ohne `--hostname` gilt der Hostname aus dem konfigurierten Origin. Verwenden Sie bei eingeschaltetem Multisite für Zustandsprüfungen (Health Checks) einen registrierten Hostnamen.

Das Netzwerkregister und die Betreibersitzungen liegen in `network/registry.db` unter dem ursprünglichen Datenverzeichnis. Beschränken Sie den Zugriff auf dieses Verzeichnis. Der Schlüssel des Netzwerkeigentümers ist unabhängig von den Administrator-Zugangsdaten der einzelnen Websites. Multisite über HTTPS verwendet `__Host-press_session` und `__Host-press_network_owner`. Bei HTTPS-Sitzungen aus der Zeit vor dieser Änderung ist eine erneute Anmeldung nötig. Bei der Entwicklung über Loopback-HTTP gelten weiterhin die hostgebundenen Cookie-Namen ohne Präfix. Lokale Betreiberbefehle nutzen den Zugriff des Betriebssystems auf das Datenverzeichnis und bei PostgreSQL die konfigurierten Datenbank-Zugangsdaten.

Legen Sie für jede Website einen DNS-Eintrag an und nehmen Sie ihren Hostnamen in die TLS-Einrichtung auf. Press verwendet Schema und Port des konfigurierten Origins für alle Websites, auch für Links, die Aufgaben erzeugen. Beendet ein vertrauenswürdiger Proxy die TLS-Verbindung, konfigurieren Sie `PRESS_TRUSTED_PROXIES`. Der Proxy muss `X-Forwarded-Host` mit dem tatsächlichen Hostnamen überschreiben, jeden vom Client gelieferten Wert verwerfen und das tatsächliche Protokoll setzen. Ein angehängter weitergeleiteter Hostname wird abgelehnt. Eine Anfrage an einen nicht registrierten Hostnamen liefert HTTP 404.

Verwenden Sie bei PostgreSQL eine Verbindungs-URI mit genau einem Schema in `search_path`. Fehlt die Angabe, verwendet Press `public` und prüft beim Aktivieren, ob die aktuelle Vorgabe bereits dorthin führt. Weitere Websites verwenden generierte Schemas in derselben Datenbank. Die Datenbankrolle braucht das Recht, Schemas anzulegen und zu besitzen. Planen Sie in `max_connections` bis zu **18 PostgreSQL-Verbindungen je bedientem Netzwerk** ein: 16 für vier geladene Anwendungen, eine für den Durchlauf der Aufgabensuche und eine für die Nutzungsansicht des Netzwerks. Lassen Sie Reserven für Administration, andere Prozesse und CLI-Befehle. Aktualisierungen beim Start laufen nacheinander. Installieren Sie für Sicherungen und Aktualisierungen kompatible Versionen von `pg_dump` und `pg_restore`. Dateien und generierte Einrichtungsschlüssel weiterer Websites liegen bei beiden Datenbanktreibern in `network/sites/<site-id>/`.

## Websites betreiben

Erstellen Sie eine Website in der Netzverwaltung oder über die CLI.

```sh
press site create --hostname two.localhost --title "Field Notes" --email editor@example.test
press setup-link --site two.localhost
press site list
press site suspend two.localhost
press site resume two.localhost
press site remove two.localhost --keep-data
```

Geben Sie den privaten Einrichtungslink an den ersten Eigentümer weiter. Das Einrichtungsformular verwendet die beim Erstellen angegebene E-Mail-Adresse. Mit `setup-link --site HOST --rotate` stellen Sie einen neuen Link aus. Jeder Eigentümer legt die Benutzer seiner Website an und verwaltet sie.

Wenn Sie eine Website sperren, nimmt sie keine neuen Anfragen mehr an, und die Anwendung wird beendet, sobald laufende Arbeiten abgeschlossen sind. Die Netzverwaltung zeigt den Status der Website, ob die Anwendung geladen ist und wie viele Bytes ihr lokales Verzeichnis belegt. Die lokalen Bytes schließen SQLite-Dateien ein. Bei PostgreSQL wird außerdem die Datenbankgröße des Website-Schemas in Bytes angezeigt. „Entfernen und Daten behalten“ behält die Reservierung des Hostnamens, die Datenbank und die Dateien. Um den Hostnamen freizugeben und Datenbank und Dateien endgültig zu löschen, halten Sie Press an und führen `press site remove HOST --delete-data` aus. Die erste Website kann gesperrt, aber nicht entfernt werden.

Das Netzwerk hält bis zu vier Anwendungen im Speicher, jeweils mit acht gleichzeitigen Plätzen für Plugin-Gäste und zwei Workern für dauerhafte Aufgaben. Laufende Anfragen, Aufrufe von Plugin-Gästen und Worker-Pakete halten eine Anwendung geladen, bis sie fertig sind. Der Aufräumdurchlauf kann eine Anwendung entladen, wenn Anfragen und Arbeiten abgeschlossen sind und zwei Minuten lang weder eine Anfrage noch ein Wecksignal eingegangen ist. Bei einer Anfrage oder wenn die Netzwerkabfrage fällige Arbeit findet, wird sie wieder geladen. Eine Anfrage an eine nicht geladene Anwendung kann eine andere Website verdrängen, sobald deren Anfragen und Arbeiten abgeschlossen sind. Das Netzwerk erlaubt vier Kaltstarts auf einmal und gibt danach je Sekunde einen weiteren frei. Je Client-IP erlaubt es drei Kaltstarts auf einmal, gibt alle zwei Sekunden einen weiteren frei und lässt zwei gleichzeitig laufende Anfragen zu, die eine nicht geladene Anwendung brauchten. Ist die Annahme begrenzt, antwortet Press mit HTTP 503 und `Retry-After`.

Die SMTP-Einstellungen verwalten Sie in der Verwaltung der jeweiligen Website. Das SMTP-Passwort einer weiteren Website legen Sie in `smtp.password` in deren Datenverzeichnis ab. Beschränken Sie den Dateizugriff auf den Press-Betreiber. Laden Sie die Website nach einer Änderung der Datei neu. Die erste Website verwendet `PRESS_SMTP_PASSWORD`.

## Aktualisierungen, Sicherungen und Exporte

Halten Sie alte Press-Programme an, bevor Sie das aktualisierte Programm mit denselben Schemas starten. Die Schlüssel der Advisory Locks haben sich in dieser Version geändert. Alte und neue Programme stimmen sich deshalb bei Migrationen, Typrouten und der Aufbewahrung im Postausgang nicht miteinander ab.

Beim Start werden ausstehende Migrationen für jede Website unabhängig ausgeführt. Bestehende Websites erhalten vor der Migration eine eigene Sicherung unter `backups/` in ihrem Website-Verzeichnis. Eine ungültige Website-Konfiguration oder ein dauerhafter Migrationsfehler sperrt die betroffene Website. Das Serverprotokoll nennt Hostnamen und Ursache. Vorübergehende Fehler beim Öffnen liefern HTTP 503 mit `Retry-After`. Die nächste Anfrage an die nicht geladene Website oder das nächste Wecksignal für fällige Arbeit kann es nach der Wartezeit erneut versuchen. Diese beginnt bei einer Sekunde und steigt auf bis zu 30 Sekunden.

```sh
press backup --site two.localhost --output /path/to/field-notes-backup
press export wxr --site two.localhost
press export status JOB --site two.localhost
press export download JOB /path/to/field-notes.xml --site two.localhost
```

Führen Sie alle Schritte eines Exports mit demselben Hostnamen aus. Eine Sicherung im Netzwerk enthält die gewählte SQLite-Datenbank oder das PostgreSQL-Schema, lokale Medien und Designs sowie die Sicherungskennung der Website. Bewahren Sie das Netzwerkregister und die vom Betreiber verwalteten Geheimnisse getrennt auf.

Für eine Wiederherstellung sperren Sie die gewählte Website und halten den Netzwerkprozess an. Verwenden Sie eine mit `backup --site` erstellte Sicherung derselben Website oder eine Datei aus **Werkzeuge → Sicherungen** oder aus externem Speicher. Haben Sie das Netzwerk neu aufgebaut, fügen Sie die Website zuerst mit demselben Hostnamen wieder hinzu. Wählen Sie einen Administrator aus der Sicherung.

```sh
press restore /path/to/field-notes-backup --site two.localhost --as owner
press site resume two.localhost
press serve
```

Die Wiederherstellung sperrt das Netzwerk exklusiv für die Wartung und stellt die Dateien in einem Zwischenverzeichnis bereit, bevor sie installiert werden. Bei PostgreSQL wird das alte Schema vorübergehend umbenannt und die Sicherung unter dem ursprünglichen Namen der Website in einen neuen Namensraum eingespielt. Wird der Vorgang unterbrochen, lassen Sie das Netzwerk angehalten, während Sie das Zwischenverzeichnis und das aufbewahrte Schema oder die Dateien untersuchen.
