# Sicherungen

Üben Sie auf einer Testwebsite. Eine Wiederherstellung ersetzt Datenbank, Medien und Designs einschließlich aller Änderungen seit der Sicherung.

Auch nach einem [Domainwechsel](go-live.md) können Sie frühere Sicherungen dieser Website herunterladen und wiederherstellen. Fehlt eine Sicherung, lassen Sie den ursprünglichen Einrichtungsschlüssel, den Datenbanktyp und `backups/managed` prüfen. Press überspringt Sicherungen, die sich der Website nicht zuordnen lassen. Behalten Sie Ihre separate ZIP-Datei.

## 1. Zeitplan prüfen

Öffnen Sie als Eigentümer **Werkzeuge** → **Sicherungen** → **Sicherungseinstellungen**. Aktivieren Sie **Täglich sichern**. Wählen Sie eine ruhige Uhrzeit in der Zeitzone Ihrer Website. Legen Sie fest, wie viele tägliche und wöchentliche Sicherungen Sie behalten möchten.

![Zeitplan und Speicherort der Sicherungen](images/backup-settings.png)

## 2. Zweite Kopie aufbewahren

1. Lassen Sie auf einem anderen Datenträger einen [Sicherungsordner einrichten](../../de/install.md#eine-website-sichern). Wählen Sie unter **Sicherungen kopieren nach** die Option **Sicherungsordner auf dem Server**.
2. Wählen Sie **Einstellungen speichern** und **Sicherung erstellen**. Aktualisieren Sie die Ansicht und prüfen Sie die Uhrzeit der externen Kopie. Bei Fehlern prüfen Sie den [Website-Zustand](problems.md).
3. Zeigen Sie auf die Zeile und wählen Sie **Herunterladen**. Bewahren Sie die ZIP-Datei geschützt auf einem anderen Gerät auf. Das geht auch ohne Serverordner.

Verwahren Sie die Passphrase für verschlüsselte externe Kopien getrennt. Ohne sie können Sie diese Kopien nicht öffnen. Lokale Sicherungen bleiben lesbar.

## 3. Wiederherstellung testen

1. Notieren Sie die Sicherungszeit. [Veröffentlichen Sie einen Testbeitrag](write-a-post.md) und kopieren Sie seine Adresse.
2. Wählen Sie unter **Sicherungen** die vorherige Sicherung und **Wiederherstellen**. Prüfen Sie Website und Datum. Lesen Sie die Warnung vor **Sicherung wiederherstellen**. Press erstellt zunächst eine Sicherheitskopie.
3. Warten Sie auf die Bestätigung. Melden Sie sich bei Bedarf mit dem damaligen Konto an. Prüfen Sie die Beitragsliste und die gespeicherte Adresse. Der Testbeitrag sollte verschwunden sein.

Prüfen Sie vor dem Versand [Änderungen an Newsletter-Abos](../../de/plugins/newsletter.md#eine-sicherung-wiederherstellen). [Wiederherstellung auf einem anderen Server](../../de/cli.md#wiederherstellung).
