# Press-CLI

Die Befehlssyntax zeigen `press help`, `press help content` oder `press help content update`. Mit `--config FILE` richtet sich ein Befehl an eine bestimmte Website. Press verwendet standardmäßig den Website-Eigentümer. Wer lokal Zugriff auf den Server hat, kann mit `--as LOGIN` ein anderes aktives Konto wählen. Der Befehl läuft mit den Berechtigungen dieses Kontos. Wurde eine Website über die CLI eingerichtet, gilt standardmäßig ihr ältester aktiver Administrator.

Ergänzen Sie in einem Netzwerk `--site HOST` bei Befehlen, die auf die Daten einer Website wirken. So ändert `press option set --site second.example.com site.title '"Second site"'` den Titel der zweiten Website. Für die netzwerkweite Verwaltung verwenden Sie `press network` und `press site`.

Mit `--json` erhalten Sie kompaktes JSON auf stdout und bei Fehlern ein REST-Problemobjekt auf stderr. Ohne diese Option geben Listenbefehle Tabellen und Fehler eine kurze Zusammenfassung aus. Die Exit-Codes sind 0 für Erfolg, 1 für falschen Aufruf oder ungültige Eingabe, 2 für eine fehlende Ressource, 3 für einen Konflikt, 4 für verweigerte Anmeldung oder fehlende Berechtigung und 5 für andere Fehler.

## Inhalte und Medien

```sh
press content list --type post --status draft --q launch --limit 10 --json
press content get ITEM_UUID
press content create --title "Launch notes" --slug launch-notes --body notes.md --json
press content update ITEM_UUID --body - --format blocks < notes.json
press content translate ITEM_UUID --language uk
press content lock ITEM_UUID --lease LEASE_UUID
press content unlock ITEM_UUID --lease LEASE_UUID
press content trash ITEM_UUID --json
press content restore UNDO_UUID
press content export ITEM_UUID --format blocks > notes.json
press media import image.png --alt "Launch illustration"
```

Die Liste akzeptiert `--type`, `--status`, `--visibility`, `--q`, `--cursor`, `--sort`, `--term`, `--term-mode`, `--field`, `--author`, `--parent`, `--updated-after`, `--updated-before`, `--limit`, `--exclude-trash` und `--include-labels`. Übergeben Sie mit `--term` durch Kommas getrennte UUIDs von Begriffen und wählen Sie mit `--term-mode` zwischen `and` und `or`. Für mehrere Felder wiederholen Sie `--field KEY=VALUE`, zum Sortieren nach einem Feld verwenden Sie `--sort field.KEY`. Geben Sie den Cursor an, den die vorherige Seite geliefert hat. Der Papierkorb-Befehl liefert eine UUID zum Rückgängigmachen, die 15 Minuten gültig ist.

Neue Inhalte erhalten standardmäßig den Typ `post` und den Status Entwurf. Beim Erstellen und Aktualisieren können Sie außerdem mit `--patch FILE` ein JSON-Objekt mit REST-Feldern des Eintrags übergeben. Mit `-` lesen `--patch` und `--body` von stdin. Je Befehl ist nur eine Eingabe über stdin möglich. Verwenden Sie Block-JSON, wenn Inhalte vollständig erhalten bleiben sollen. Der Markdown-Import unterstützt Überschriften, Absätze und Codeblöcke. Der Markdown-Export unterstützt diese Blöcke mit unformatiertem Text.

`content translate` kopiert die gespeicherten Blöcke, Felder, Begriffe und das Beitragsbild in einen verknüpften Entwurf in einer anderen aktivierten Sprache. Der Entwurf erhält einen freien URL-Kurznamen auf Grundlage des Originaltitels, bei Ukrainisch in Umschrift. Stellen Sie die Übersetzung vor dem Veröffentlichen fertig. **Übersetzung veröffentlichen** im Editor markiert die Übersetzung beim selben Speichern als fertig.

Verwenden Sie dieselbe vom Client erzeugte Lease-UUID, um eine Bearbeitungssperre zu verlängern. Sperren laufen nach 45 Sekunden ab. Mit `--take-over` ersetzen Sie eine andere aktive Sperre. Zum Schreiben eines Eintrags ist weiterhin seine aktuelle Version nötig.

Website-Eigentümer können `press snippets get` und `press snippets set --head FILE --footer FILE` verwenden. Geben Sie nur die Dateien für die Felder an, die Sie ändern möchten. Eine leere Datei leert das Feld. In einem Netzwerk verwenden Sie `--site HOST`.

`press backup --output NEW_DIRECTORY` schreibt einen SQLite-Snapshot oder einen PostgreSQL-Dump mit Medien und Designs. PostgreSQL benötigt ein kompatibles `pg_dump` im PATH. In einem Netzwerk wählen Sie mit `--site HOST` die Website und beschränken den Dump auf ihr Schema. Die Verwaltung speichert die von Press verwalteten Sicherungen im Datenverzeichnis der gewählten Website und bietet sie als ZIP zum Herunterladen an.

## Konten, Optionen, Aufgaben und Token

| Befehl | Zweck |
| --- | --- |
| `user list` | Benutzer auflisten. |
| `user create --login LOGIN --email EMAIL [--name NAME] [--role ROLE]` | Das Anfangspasswort aus der ersten Zeile von stdin lesen. Standardrolle ist `subscriber`. Eine leere Datenbank lässt sich mit einem Administrator einrichten. |
| `user set-role USER_UUID ROLE` | Die Rolle eines Benutzers festlegen. |
| `user reset-link USER_UUID` | Einen einmal verwendbaren Link ausgeben, der eine Stunde gültig ist. Dieser Befehl sendet keine E-Mail. |
| `option get KEY`, `option set KEY JSON_VALUE`, `option list` | Website-Einstellungen lesen und ändern. Setzen Sie JSON-Zeichenfolgen so in Anführungszeichen, wie Ihre Shell es verlangt. |
| `cron list`, `cron run JOB` | Geplante Aufgaben auflisten oder eine Aufgabe über ihren Zeitplanschlüssel sofort einreihen. Der Worker des Servers führt sie aus. |
| `token create --label LABEL --scope SCOPE[,SCOPE...] [--expires 24h]` | Ein Token mit Geltungsbereich ausstellen und das Geheimnis einmal ausgeben. Die Gültigkeit beträgt standardmäßig 30 Tage. |
| `token list`, `token revoke TOKEN_UUID` | Ihre Token mit Geltungsbereichen, letzter Verwendung und Widerrufsverlauf ansehen oder ein Token widerrufen. Bei älteren Token werden die Geltungsbereiche aus den gespeicherten Berechtigungen abgeleitet. |
| `cache clear` | Das Leeren des Seitencaches auf dem laufenden Server einreihen. Ein freier Worker sucht innerhalb von fünf Sekunden nach der Aufgabe. |
| `plugin install ZIP` | Ein ZIP als inaktives Plugin installieren. Um in einem Schritt zu installieren oder zu aktualisieren und zu aktivieren, übergeben Sie `--approve` mit den vom Paket angeforderten Berechtigungen, Endpunkten und Diensten. |
| `plugin activate ID` | Bei einem aktiven Plugin gelingt dieser Befehl auch ohne Angabe von Berechtigungen und erhält die bestehenden Freigaben. Für die erste Aktivierung übergeben Sie genau die Berechtigungen aus dem Manifest in `--grants` und die ausgehenden URLs in `--endpoints`, jeweils durch Kommas getrennt. Dienstadressen führen Sie in `--services` auf. Für eine Adresse aus einer Einstellung schreiben Sie `setting:NAME/PATH`. Mit `--reclaim` geben Sie die aufgeführten Inhaltstypen einer früheren Installation frei. |
| `plugin deactivate ID`, `plugin remove ID` | Ein Plugin deaktivieren oder entfernen. Mit `--keep-data` bleiben beim Entfernen die Plugin-Daten erhalten. |
| `plugin test DIRECTORY` | Die Hooks des Manifests lokal mit synthetischen Daten ausführen. |

Die Geltungsbereiche heißen `content:read`, `content:write`, `content:publish`, `media:write`, `comments:moderate`, `settings:manage`, `users:manage` und `plugins:manage`. Ein Token erhält nur Berechtigungen, die der angegebene Benutzer selbst hat. Beim Erstellen und Aktualisieren können Sie `--token TOKEN` anstelle von `--as` verwenden.

## Wiederherstellung

Halten Sie die Website an und verweisen Sie in einer Konfiguration für die Wiederherstellung auf ein neues Datenverzeichnis. Übergeben Sie ein vertrauenswürdiges Sicherungsverzeichnis oder die Datenbanksicherung an `press restore BACKUP --config FILE`. Ein Verzeichnis oder eine `.zip`-Datei aus **Werkzeuge → Sicherungen** oder aus externem Speicher enthält auch Medien und Designs, sofern vorhanden. Eine einzelne Datenbankdatei stellt nur die Datenbank wieder her.

Für eine verschlüsselte Kopie (`.zip.sealed`) setzen Sie `PRESS_BACKUP_PASSPHRASE` auf deren Passphrase. Bei der Wiederherstellung werden Dateien neben dem neuen Datenverzeichnis entpackt. Halten Sie deshalb freien Speicherplatz für zwei Kopien der Website bereit.

SQLite-Sicherungen werden vor den Migrationsprüfungen beim Start kopiert und auf Datenbankintegrität und konsistente Fremdschlüssel geprüft. PostgreSQL benötigt eine leere Zieldatenbank, eine `press.dump` im Custom-Format und `pg_restore` im PATH. Der Dump wird in einer einzigen Transaktion eingespielt. Danach folgen die normalen Migrationen beim Start und die Prüfung, ob die wiederhergestellte Website einen Administrator hat.

Wie Sie `press mcp` als lokalen Werkzeugserver betreiben, beschreibt die [MCP-Konfiguration](mcp.md).
