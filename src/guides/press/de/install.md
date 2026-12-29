# Press-Referenz für Betreiber

Für eine persönliche Installation beginnen Sie mit [Press installieren und anmelden](../guide/de/install.md). Für alltägliche Aufgaben verwenden Sie das [Handbuch](../guide/de/README.md). Diese Referenz behandelt Prüfung, Serverkonfiguration, Speicherung und Wiederherstellung.

## Herunterladen und prüfen

Laden Sie das Archiv für Ihre Plattform und `SHA256SUMS` aus derselben vertrauenswürdigen Quelle herunter. Der lokale Release-Build schreibt beide nach `dist/release/0.11.0/`. Mit der Prüfsumme erkennen Sie Änderungen am Archiv. Vergleichen Sie sie mit einer Prüfsumme aus einer vertrauenswürdigen Quelle.

| System | Archiv |
| --- | --- |
| Windows x64 | `press-0.11.0-windows-amd64.zip` |
| Linux x64 | `press-0.11.0-linux-amd64.tar.gz` |
| Linux ARM64 | `press-0.11.0-linux-arm64.tar.gz` |
| macOS Intel | `press-0.11.0-darwin-amd64.tar.gz` |
| macOS Apple-Chip | `press-0.11.0-darwin-arm64.tar.gz` |

Führen Sie unter Windows PowerShell im Download-Verzeichnis aus und vergleichen Sie den angezeigten Hashwert mit der Windows-Zeile in `SHA256SUMS`.

```powershell
Get-FileHash .\press-0.11.0-windows-amd64.zip -Algorithm SHA256
New-Item -ItemType Directory .\press-0.11.0
tar.exe -xf .\press-0.11.0-windows-amd64.zip -C .\press-0.11.0
Set-Location .\press-0.11.0
.\press.exe version
```

Setzen Sie unter Linux oder macOS `archive` auf Ihre Datei. Verwenden Sie `sha256sum` unter Linux oder `shasum -a 256` unter macOS und vergleichen Sie das Ergebnis mit der passenden Zeile in `SHA256SUMS`.

```sh
archive=press-0.11.0-linux-amd64.tar.gz
sha256sum "$archive"
mkdir press-0.11.0
tar -xzf "$archive" -C press-0.11.0
cd press-0.11.0
./press version
```

Die macOS-Archive sind nicht signiert. Blockiert Gatekeeper eine geprüfte Kopie, können Sie diesen Startversuch unter **Systemeinstellungen → Datenschutz & Sicherheit** ansehen und **Dennoch öffnen** wählen, wenn Sie dem Programm vertrauen. Beachten Sie die Regeln Ihrer Organisation für unsignierte Software.

## Erster Start

Für eine neue Website führen Sie `press serve` im vorgesehenen Arbeitsverzeichnis aus. Standardmäßig ist Press unter `http://127.0.0.1:8080` erreichbar. Halten Sie die Einrichtungsadresse geheim. Siehe [erste Anmeldung und neuer Einrichtungslink](../guide/de/install.md). Wenn Sie den Link bei einer ausdrücklich angegebenen Adresse erneuern, verwenden Sie dasselbe `--addr` wie bei `serve`.

## E-Mail und Leser

Für SMTP mit Anmeldung übergeben Sie `PRESS_SMTP_PASSWORD` über die private Serverumgebung. Press übermittelt dieses Passwort an den konfigurierten Host. Erlauben Sie Änderungen nur vertrauenswürdigen Mitarbeitenden. Für den Zugriff auf den Postausgang sind die Berechtigungen zur Verwaltung von Benutzern und von Einstellungen nötig. Ist SMTP konfiguriert, macht Press Link-Token im Verlauf der letzten Zustellungen unkenntlich. Siehe [E-Mail einrichten und testen](../guide/de/problems.md#e-mail-kommt-nicht-an).

Die Registrierung unter **Einstellungen → Leser** ist standardmäßig ausgeschaltet. Neue Leser erhalten die Rolle „Abonnent“. Die E-Mail-Bestätigung ist standardmäßig eingeschaltet. Ohne sie kann sich jemand mit der Adresse einer anderen Person registrieren. Siehe [Datenschutzanfragen](../guide/de/privacy.md) und [Konten für Mitarbeitende](../guide/de/people.md).

## Betrieb

Nur Eigentümer können die Zwei-Faktor-Pflicht, die Aufbewahrungsfrist des Prüfprotokolls, die URL des Release-Feeds und den Code für Kopf- und Fußbereich ändern. Rollenberechtigungen, Wiederherstellung und das Format des Release-Feeds beschreibt [Konten und Betrieb](accounts.md), Bearbeitung und Medien die [Verwaltung](admin.md).

## Abgesicherter Modus

Eigentümer können unter **Design → Code für Kopf- und Fußbereich** Code für die gesamte Website hinzufügen. Dadurch werden auf öffentlichen Seiten Inline-Skripte und Inline-Stile erlaubt. Setzen Sie `PRESS_SAFE_MODE=true` oder in TOML `safe_mode = true` und starten Sie Press neu, um diesen Code zu überspringen und die normale öffentliche Content Security Policy zu verwenden. Bei einem Plugin-Fehler siehe [Häufige Probleme](../guide/de/problems.md).

## Ein Plugin hinzufügen

Prüfen Sie ein Paket mit `press plugin test DIRECTORY`. Öffnen Sie **Plugins → Plugin hinzufügen** und wählen Sie das ZIP. Prüfen Sie die angeforderten Berechtigungen und die genauen ausgehenden HTTPS-Endpunkte, bevor Sie sie genehmigen. Installieren Sie ohne Aktivierung, wenn Sie zuerst erforderliche Einstellungen eintragen müssen. Press speichert den hochgeladenen Gast, Einstellungen, Freigaben und Plugin-Daten in der Datenbank der Website. Kompilierte Wasm-Dateien unter `<data>/plugins/wasm` sind ein Cache und lassen sich neu erzeugen.

Press pausiert Plugins, die wiederholt fehlschlagen oder ihre Ausführungszeit ausschöpfen. Prüfen Sie das Fehlerprotokoll und beheben Sie die Ursache, bevor Sie ein pausiertes Plugin wieder aktivieren.

### Lokale Dienste

Plugins erreichen private Adressen nur, wenn der Server sie erlaubt. Eine einzelne Website erlaubt die Standardadresse von Ollama, `http://127.0.0.1:11434`. Um andere Adressen für den [Schreibassistenten](plugins/assistant.md) zu verwenden, setzen Sie `local_services = ["http://127.0.0.1:11435"]` in der TOML-Konfiguration oder `PRESS_LOCAL_SERVICES` auf eine durch Kommas getrennte Liste. Eine leere Liste erlaubt keine. Ein Netzwerk von Websites erlaubt standardmäßig keine.

## Anwendungen und Agenten verbinden

Benennen Sie unter **Profil → Anwendungstoken** das Token, wählen Sie die nötigen Geltungsbereiche und ein Ablaufdatum. Kopieren Sie das Geheimnis, wenn Press es anzeigt, und bewahren Sie es geschützt auf. Verwenden Sie es als HTTP-Bearer-Token. Widerrufen können Sie ein Token unter Profil. Eigentümer können auch Token anderer Benutzer widerrufen.

Damit ein Browser-Frontend auf einem anderen Origin veröffentlichte Inhalte lesen kann, öffnen Sie **Einstellungen → Headless** und tragen dessen genauen Origin ein, einschließlich Schema und eines vom Standard abweichenden Ports. CORS ist standardmäßig ausgeschaltet. Es gilt für unterstützte öffentliche Leserouten und erlaubt weder Zugangsdaten noch Schreibzugriffe.

Lokale Betreiberbefehle zeigen `press help` und `press help <command>`. Starten Sie den Server mit derselben Konfiguration und verwenden Sie `/api/v1/mcp` für MCP über HTTP, oder starten Sie `press mcp` für stdio mit einem Anwendungstoken mit passendem Geltungsbereich in `PRESS_TOKEN`. [CLI-Referenz](cli.md) · [MCP einrichten und Geltungsbereiche](mcp.md)

## Von WordPress umziehen

Folgen Sie der [Anleitung für WordPress-Import und Prüfung](import.md). Für lokale Medien verwenden Sie `press import wordpress FILE --uploads PATH` mit einem Upload-Verzeichnis oder ZIP.

## Inhalte exportieren

Wählen Sie unter **Werkzeuge → Exportieren** **WordPress-XML exportieren** für WXR. Einen übertragbaren Snapshot der Inhalte erhalten Sie mit `press export json --json` und anschließend `press export download JOB FILE`. Beide Aufgaben erzeugen Dateien zum Herunterladen. Press-JSON stellen Sie mit `press import json FILE` auf einer Website ohne Inhalte wieder her. Das JSON enthält die Sprachen der Einträge und die Verknüpfungen zwischen Übersetzungen. Um Konten, Erscheinungsbild und Plugin-Zustand wiederherzustellen, brauchen Sie eine Sicherung von Datenbank und Dateien.

`press export static NEW_DIRECTORY` schreibt die ohne Anmeldung zugängliche Website mit ihren lokalen Dateien in ein neues Verzeichnis.

## Eine Website sichern

Zeitplan, Aufbewahrung und Wiederherstellung auf derselben Website beschreibt [Sicherungen](../guide/de/backups.md). Press behält immer die neueste tägliche Sicherung und die Sicherheitskopien.

- **Kopien außerhalb des Servers.** Wählen Sie S3-kompatiblen Speicher wie Amazon S3, Cloudflare R2, Backblaze B2 oder MinIO und tragen Sie Adresse, Bucket und Schlüssel ein. Press prüft die Angaben vor dem Speichern. Die Schlüssel brauchen das Recht, Dateien zu lesen, zu schreiben, aufzulisten und zu löschen. Eine private Speicheradresse muss in `local_services` stehen.
- **Ein Ordner auf dem Server.** Um auf einen eingehängten Datenträger zu kopieren, setzen Sie `backup_dir` in der TOML-Konfiguration oder `PRESS_BACKUP_DIR`. Jede Website erhält darin einen eigenen Ordner. Ein fehlender Ordner wird als Fehler gemeldet, damit ein getrennter Datenträger auffällt.
- **Fehler.** Eine fehlgeschlagene Sicherung oder Kopie erscheint unter **Werkzeuge → Website-Zustand** und wird den Administratoren der Website per E-Mail gemeldet.

Sicherungen auf demselben Datenträger teilen sich den Speicherplatz mit unveränderten Mediendateien. Eine tägliche Sicherung belegt deshalb im Wesentlichen nur so viel Platz wie die Datenbank.

Zur Wiederherstellung auf einem anderen Server verwenden Sie [`press restore`](cli.md#wiederherstellung) mit der heruntergeladenen oder extern gespeicherten Datei. Bewahren Sie Konfiguration und Einrichtungsschlüssel bei Ihren Unterlagen für den Notfall auf. Ohne den Einrichtungsschlüssel müssen gespeicherte Plugin- und Speicherschlüssel neu eingegeben werden.

PostgreSQL benötigt kompatible Programme `pg_dump` und `pg_restore` im PATH des Dienstes. Der Datenbankbenutzer braucht das Recht, das Schema der Website anzulegen und zu ersetzen.

## Alte Adressen weiterleiten

Redakteure und Website-Eigentümer können [einzelne Weiterleitungen verwalten](../guide/de/sharing.md). Automatische Weiterleitungen decken auch geänderte Adressen von Begriffen ab.

- Geben Sie einen Pfad wie `/old-page` ein oder `/old/*` für alles unterhalb von `/old`. Endet die neue Adresse auf `/*`, bleibt der Rest der alten Adresse erhalten.
- Wählen Sie einen dauerhaften Umzug (301), einen vorübergehenden Umzug (302) oder eine entfernte Seite (410).
- Eine Seite hat immer Vorrang vor einer Weiterleitung mit derselben Adresse. Es gilt die am genauesten passende Weiterleitung.
- **CSV importieren** liest die Spalten alte Adresse, neue Adresse und Status. Der Status kann fehlen und ist dann 301. Kommas, Semikolons und Tabulatoren sind möglich. Press übernimmt die gültigen Zeilen und nennt alle Duplikate, Schleifen und Fehler mit Zeilennummer.
- **Fehlende Seiten** zeigt die Adressen, die Besucher in den letzten 30 Tagen nicht gefunden haben. Wählen Sie daneben **Weiterleitung erstellen**. Press speichert den Pfad und eine tägliche Anzahl, jedoch keine Abfrageparameter, keine IP-Adresse und keine Browserangaben. Besuche angemeldeter Mitarbeitender werden nicht gezählt.

Eine Weiterleitung kann den Teil nach einem Fragezeichen nicht berücksichtigen. Alte WordPress-Adressen wie `/?p=12` übernimmt der WordPress-Import.

## Feeds und Sprachen

Sprachkürzel für Inhalte und übersetzte Menüs beschreibt [Sprachen einrichten](../guide/de/languages.md). Verknüpfte öffentliche Einträge verweisen gegenseitig auf ihre Sprachfassungen.

Die Website veröffentlicht RSS unter `/feed.xml`. Autoren- und Datumsarchive haben ebenfalls eine `feed.xml` unterhalb des Archivpfads. Suchergebnisse finden Sie unter `/search/feed.xml?s=search+words`. Bei einer anderen Sprache als der Standardsprache beginnt der Feed-Pfad mit ihrem Präfix, etwa `/uk/search/feed.xml?s=сад`.

## Mehrere Websites bereitstellen

Richten Sie die Hostnamen aller Websites im DNS auf die Installation und konfigurieren Sie am Proxy TLS für jeden Hostnamen. Aktivieren Sie das Netzwerk mit der Konfiguration und dem Datenverzeichnis der bestehenden Website:

```sh
press network enable --hostname first.example.com
press site create --hostname second.example.com --title "Second site" --email owner@example.com
press setup-link --site second.example.com
press option set --site second.example.com site.title '"Second site"'
```

Halten Sie den Schlüssel des Netzwerkeigentümers geheim. Melden Sie sich unter `/network/` auf dem ersten Hostnamen an, um Websites im Browser zu verwalten. Die bestehende Website wird zur ersten Website und behält Datenbank und Dateien. Das Netzwerkregister liegt in `network/registry.db`. SQLite-Datenbanken und Dateien weiterer Websites liegen in `network/sites/<site-id>/`. Bei PostgreSQL hat jede weitere Website ein eigenes Schema, die Dateien liegen weiterhin im Verzeichnis dieser Website. Konten, Sitzungen, Medien und Plugins gelten jeweils nur für eine Website.

Reichen Sie den ursprünglichen HTTP-Header `Host` durch den Proxy weiter oder lassen Sie den Proxy `X-Forwarded-Host` bei jeder Anfrage mit diesem Hostnamen überschreiben. Setzen Sie `PRESS_TRUSTED_PROXIES` auf den genauen CIDR-Bereich des Proxys, damit Press den Proxy-Header nur von diesem Proxy annimmt. Bei CLI-Befehlen für eine einzelne Website geben Sie den gewünschten Hostnamen mit `--site` an. Für die netzwerkweite Verwaltung verwenden Sie `press network` und `press site`.

## Als Linux-Dienst ausführen

Die Checkliste des Website-Eigentümers für Domain, E-Mail und Start finden Sie unter [Website veröffentlichen](../guide/de/go-live.md).

Wenn Sie Domain, Port oder Protokoll einer eigenständigen Website ändern, halten Sie Press an und übertragen Sie das vollständige Datenverzeichnis einschließlich `backups/managed`. Behalten Sie den ursprünglichen Einrichtungsschlüssel und die Datenbank bei, auch eine gegebenenfalls separate PostgreSQL-Datenbank. Verwenden Sie weiterhin denselben Datenbanktreiber. Schützen Sie die Originaldateien, bis Sie unter der neuen Adresse eine frühere Sicherung heruntergeladen und eine neue erstellt haben.

Neue von Press verwaltete Sicherungen tragen eine Website-Kennung, die aus dem Einrichtungsschlüssel und dem ursprünglichen Installationseintrag abgeleitet ist. Um ältere Sicherungen nach einem Umzug zu erkennen, liest Press den Einrichtungseintrag aus dem SQLite-Snapshot oder untersucht den PostgreSQL-Dump offline mit einem kompatiblen `pg_restore` im PATH. Sicherungen, die sich nicht zuordnen lassen, bleiben auf dem Datenträger, erscheinen aber nicht in der Liste. Multisite-Sicherungen benötigen weiterhin die ursprünglich konfigurierte Adresse.

Installieren Sie das Programm unter `/usr/local/bin/press` und legen Sie ein Systemkonto `press` ohne besondere Rechte an. Speichern Sie dieses Beispiel als `/etc/systemd/system/press.service`. Press ist damit über HTTP nur lokal (Loopback) erreichbar. Eine öffentliche Installation kann TLS-Dateien verwenden oder einen HTTPS-Reverse-Proxy mit der öffentlichen `PRESS_BASE_URL` und dem CIDR-Bereich des Proxys in `PRESS_TRUSTED_PROXIES`.

```ini
[Unit]
Description=Opesora Press
After=network.target

[Service]
User=press
Group=press
StateDirectory=press
StateDirectoryMode=0700
Environment=PRESS_DATA_DIR=/var/lib/press
ExecStart=/usr/local/bin/press serve
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Führen Sie `sudo systemctl daemon-reload` und `sudo systemctl enable --now press` aus. Lesen Sie die Adresse für die Ersteinrichtung als Dienstbenutzer oder Administrator in `/var/lib/press/setup.log`. Halten Sie Press von außen unerreichbar, während Sie die Website über Loopback einrichten.

## Speicherort der Daten und PostgreSQL

SQLite beginnt in `.opesora-press/` unterhalb des Arbeitsverzeichnisses. Für einen festen Speicherort verwenden Sie `PRESS_DATA_DIR` oder `data_dir` in `press.toml`. Schützen Sie `press.db`, `setup.key`, `media/` und `themes/` vor fremdem Zugriff. Die Bildvarianten in `variants/` lassen sich neu erzeugen. SQLite verwendet WAL und standardmäßig `synchronous=NORMAL`. Setzen Sie `PRESS_SQLITE_SYNCHRONOUS=full` oder unter `[sqlite]` den Wert `synchronous = "full"`, um das WAL bei jedem Commit auf den Datenträger zu schreiben.

Für PostgreSQL stellen Sie eine eigene Datenbank bereit und geben der Datenbankrolle von Press das Recht, dort Tabellen und Indizes anzulegen. Erzeugen Sie einmalig einen privaten, zufälligen Einrichtungsschlüssel von 32 Byte, unter Linux oder macOS zum Beispiel mit `openssl rand -out /var/lib/press/setup.key 32`, und beschränken Sie den Dateizugriff auf das Dienstkonto. Verwenden Sie bei jedem Start denselben Schlüssel. Eine minimale `press.toml` sieht so aus.

```toml
db_driver = "postgres"
data_dir = "/var/lib/press"
setup_key_file = "/var/lib/press/setup.key"
```

Setzen Sie `PRESS_DATABASE_URL` in der privaten Umgebung des Dienstes auf die PostgreSQL-Verbindungs-URI. Verwenden Sie den SSL-Modus, den Ihr Datenbankserver verlangt. Sie können `PRESS_DB_DRIVER=postgres`, `PRESS_DATA_DIR` und `PRESS_SETUP_KEY_FILE` auch vollständig in der Umgebung setzen. `PRESS_CONFIG` oder `serve --config PATH` wählt die TOML-Datei. Das Datenverzeichnis enthält weiterhin Medien, installierte Designs und Sicherungen vor Aktualisierungen.

## Sichern und aktualisieren

Für eine lokale SQLite-Installation mit Standardpfaden siehe [Press aktualisieren](../guide/de/update.md). Bei betreuten Installationen verwenden Sie durchgehend das Dienstkonto und dessen Konfiguration.

1. Halten Sie alle Press-Prozesse an, die in die Website schreiben. Bewahren Sie eine separate Kopie der Medien, der installierten Designs, der Konfiguration und des Einrichtungsschlüssels auf. Bei SQLite erstellen Sie mit `press backup --output /path/to/new-backup` des derzeit installierten Programms einen konsistenten Datenbank-Snapshot samt Medien und Designs. Bewahren Sie die gesicherte Datenbank zusammen mit diesen Dateien auf.
2. Bei PostgreSQL bewahren Sie neben den Dateien einen Dump im Custom-Format auf. Verwenden Sie Host, Port, Benutzer, Datenbank und TLS-Einstellungen von Press. Sind die PostgreSQL-Clienteinstellungen und eine Passwortdatei eingerichtet, führen Sie zum Beispiel `pg_dump --host=localhost --port=5432 --username=press --dbname=press --format=custom --no-password --file=press.dump` aus. Automatische Sicherungen benötigen ein kompatibles `pg_dump` im PATH des Press-Dienstes und eine PostgreSQL-Verbindungs-URI in `PRESS_DATABASE_URL` oder `database_url`. Verwenden Sie eine Konfiguration des Clientschlüssels ohne direkt eingetragenes `sslpassword`.
3. Entpacken Sie das neue Programm in ein neues Verzeichnis und verweisen Sie es auf die bestehende Konfiguration und das bestehende Datenverzeichnis. Führen Sie mit dieser Konfiguration `press migrate --dry-run` aus, um die Nummern der ausstehenden Migrationen zu sehen.
4. Starten Sie das neue Programm. Bevor Press ein bestehendes Schema ändert, schreibt es `backups/<UTC timestamp>-pre-0.11.0.db` in das Datenverzeichnis und behält die fünf neuesten automatischen Datenbanksicherungen. SQLite verwendet `VACUUM INTO`. Bei PostgreSQL ist die `.db`-Datei ein Dump im Custom-Format. Kann Press den Dump nicht vollständig erstellen, verweigert es beim Start die Migration einer bestehenden PostgreSQL-Datenbank.
5. Lesen Sie das Migrationsprotokoll, melden Sie sich an und öffnen Sie einen veröffentlichten Beitrag mit seinen Medien. Eine fehlgeschlagene Migration macht die Transaktion rückgängig und nennt die gespeicherte Sicherung. Um nach einer erfolgreichen Aktualisierung zum alten Stand zurückzukehren, halten Sie Press an und stellen das alte Programm mit der passenden Datenbank und den passenden Dateien wieder her. Stellen Sie SQLite in einem leeren Datenverzeichnis wieder her, damit keine übrig gebliebenen WAL-Dateien auf die Kopie angewendet werden. Einen PostgreSQL-Dump stellen Sie mit `pg_restore --exit-on-error --dbname=press_restore`, gefolgt vom Pfad des Dumps, in einer leeren, für die Website konfigurierten Datenbank wieder her.


