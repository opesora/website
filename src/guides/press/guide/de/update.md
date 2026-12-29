# Press aktualisieren

Diese Schritte gelten für eine lokale SQLite-Installation. Bei Hosting, PostgreSQL, einem Dienst oder einem separaten Datenordner verwenden Sie die [Serveranleitung](../../de/install.md#sichern-und-aktualisieren).

## 1. Rückkehr vorbereiten

1. Notieren Sie die Adresse eines Beitrags. Beenden Sie alle Bearbeitungen und [sichern Sie die Website](backups.md) außerhalb des Website-Ordners.
2. [Prüfen Sie den Download](../../de/install.md#herunterladen-und-prüfen). Entpacken Sie das neue Programm in einen neuen Ordner. Starten Sie es noch nicht.
3. Beenden Sie das alte Programm mit Strg+C. Warten Sie auf die Eingabeaufforderung. Blenden Sie versteckte Dateien ein und kopieren Sie den gesamten Ordner `.opesora-press` neben das neue Programm. Prüfen Sie `press.db`, Einrichtungsschlüssel und Medien. Lassen Sie das Original unverändert.

## 2. Aktualisierung testen

Führen Sie im neuen Ordner `.\press.exe migrate --dry-run` oder `./press migrate --dry-run` aus. Bei Fehlern halten Sie an. Starten Sie andernfalls `.\press.exe serve` oder `./press serve`. Press aktualisiert beim Start die Datenbank. Erscheint eine neue Einrichtungsadresse, stoppen Sie Press und prüfen Sie die Kopie.

Melden Sie sich unter `/admin/` an. Wählen Sie **Werkzeuge** → **Website-Zustand** → **Erneut prüfen**. Prüfen Sie ausstehende Migrationen und Fehler sowie Text, Bilder und Layout des Beitrags. Starten Sie künftig aus dem neuen Ordner, wenn alles funktioniert.

## 3. Zur alten Version zurückkehren

Stoppen Sie das neue Programm und bewahren Sie dessen Ordner auf. Starten Sie die alte Version ausschließlich mit ihrer ursprünglichen Datenbank. Prüfen Sie den Beitrag erneut. Änderungen aus der neuen Kopie fehlen hier.
