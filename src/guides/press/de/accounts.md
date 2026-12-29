# Konten und Betrieb

## Rollen

Öffnen Sie Benutzer → Rollen, um eine mitgelieferte Rolle zu duplizieren. Geben Sie Rollenschlüssel, Namen und Berechtigungen ein. Der Schlüssel bleibt gleich, auch wenn sich der Anzeigename ändert. Weisen Sie die neue Rolle unter Benutzer zu. Eine eigene Rolle lässt sich löschen, sobald alle ihre Benutzer eine andere Rolle erhalten haben. Press schützt die mitgelieferten Rollen und verlangt für den Notfall mindestens einen aktiven Administrator.

Wenn Sie eine Rolle speichern oder einem Benutzer eine andere Rolle zuweisen, wird das CSRF-Token der betroffenen Sitzung erneuert. Für Browsersitzungen und Anwendungstoken gelten stets die aktuellen Berechtigungen. Anwendungstoken behalten ihren ursprünglichen Geltungsbereich.

## Profil und Zwei-Faktor-Anmeldung

Unter Profil können Mitarbeitende eine Biografie und eine Website eintragen und wählen, ob die öffentliche Seite den eigenen Anzeigenamen oder den Anmeldenamen zeigt. Die mitgelieferten Designs zeigen diese Angaben in den Autorenarchiven.

Die Einrichtung beschreibt [Benutzer und Rollen](../guide/de/people.md), die Wiederherstellung [Häufige Probleme](../guide/de/problems.md). Leser können die Einrichtung auf ihrer Kontoseite starten.

Der Authenticator verwendet RFC 6238 mit Schritten von 30 Sekunden und toleriert eine Uhrabweichung von einem Schritt in beide Richtungen. Fehlversuche bei der Codeeingabe werden je Konto und IP-Adresse gedrosselt.

Unter Werkzeuge → Website-Zustand legen Sie für die gesamte Website fest, ob Rollen, die veröffentlichen oder Benutzer verwalten, die Zwei-Faktor-Anmeldung verwenden müssen. Die Pflicht gilt ab der nächsten Anmeldung dieser Benutzer. Bestehende Anwendungstoken verwenden weiterhin die ihnen zugewiesenen Geltungsbereiche.

Der Website-Eigentümer kann einen verlorenen Authenticator zurücksetzen, indem er auf dem Server `press user reset-2fa EMAIL` ausführt. In einem Netzwerk wählen Sie die Website mit `--site HOST`. Der Befehl widerruft bestehende Browsersitzungen, entfernt den Authenticator und die Wiederherstellungscodes und vermerkt das Zurücksetzen im Prüfprotokoll der Website. Jede protokollierte Aktion von der Befehlszeile, auch Änderungen an Code-Schnipseln, Rollen und Benutzern sowie Mehrfachbearbeitungen, wird mit dem Akteur `cli:` und der angehängten Benutzer-ID des ausführenden Kontos aufgezeichnet. Mehrfachbearbeitungen und ihre Rücknahme schreiben je geändertem Eintrag einen Protokolleintrag `item.bulk` oder `item.bulk_undo`. Benutzer, für die die Pflicht gilt, richten die Zwei-Faktor-Anmeldung bei der nächsten Anmeldung erneut ein.

Ist eine Zwei-Faktor-Anmeldung nötig, antwortet der REST-Endpunkt für Sitzungen nach Annahme des Passworts mit HTTP 202 und einer undurchsichtigen `challenge`. Ein nicht leerer `key` ist das Base32-Geheimnis für die vorgeschriebene Einrichtung. Senden Sie die Challenge und den `code` in einem zweiten POST mit dem konfigurierten Origin an denselben Endpunkt. Nach erfolgreicher Einrichtung erhalten Sie die zehn `recovery_codes` mit HTTP 200 und einem Sitzungscookie. Andere erfolgreiche Anmeldungen liefern HTTP 204 mit dem Sitzungscookie.

## Zustand und Protokoll

Werkzeuge → Website-Zustand prüft Verbindung und Version der Datenbank, freien Speicherplatz auf dem Datenträger, die letzten Sicherungen und SMTP-Zustellungen, überfällige Aufgaben in der Warteschlange, fehlgeschlagene Aufgaben, aktuelle Plugin-Fehler, den kanonischen Origin samt HTTPS und ausstehende Migrationen. Jede Prüfung zeigt ihren Status und nötige Maßnahmen. Denselben Bericht erhalten Sie auf dem Server mit `press health --json`. Für eine Website in einem Netzwerk ergänzen Sie `--site HOST`.

Werkzeuge → Prüfprotokoll zeigt die 100 neuesten passenden Ereignisse innerhalb der Aufbewahrungsfrist. Filtern Sie nach Akteur-ID, Aktion, Objekt oder UTC-Datum. Der Eigentümer und Rollen mit der Berechtigung `audit.read` können das Protokoll einsehen. Aktionen wie Rollenänderungen, Profiländerungen und das Zurücksetzen der Zwei-Faktor-Anmeldung haben feste Namen. Die Aufbewahrungsfrist beträgt standardmäßig 90 Tage und kann zwischen 30 und 3650 Tagen liegen. Wie die Zwei-Faktor-Pflicht können nur Website-Eigentümer sie ändern. Die geplante Kontobereinigung entfernt abgelaufene Einträge.

Die Übersicht zeigt Entwürfe, für berechtigte Rollen die letzten protokollierten Aktivitäten, für Website-Verwalter eine Zusammenfassung des Website-Zustands und für Moderatoren die Zahl der ausstehenden Kommentare.

## Release-Feed

Die URL des Release-Feeds ist standardmäßig leer. Trägt ein Eigentümer unter Website-Zustand eine HTTPS-URL ein, wird der Feed beim Aufruf der Übersicht geprüft, je Website höchstens einmal in 24 Stunden. Der Feed muss HTTP 200 und ein JSON-Objekt von höchstens 4 KiB liefern.

```json
{
  "version": "0.10.0",
  "notes_url": "https://releases.example.test/press/0.10.0"
}
```

Die Version besteht aus drei Zahlen. Die URL der Versionshinweise muss HTTPS verwenden. Für die Anfrage gelten die Regeln von Press für ausgehende Verbindungen. Private Endpunkte und Weiterleitungen sind gesperrt. Der Eigentümer sieht einen Hinweis, wenn die Version im Feed neuer ist als die laufende. Aktualisierungen installiert der Betreiber.
