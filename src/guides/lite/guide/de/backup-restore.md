# Sichern und wiederherstellen

Es gibt zwei Arten von Kopien. Sie brauchen beide.

| | Sicherungsdatei | Automatischer Wiederherstellungspunkt |
| --- | --- | --- |
| Wer erstellt sie | Sie | Die App |
| Wo liegt sie | Wo Sie sie speichern, zum Beispiel auf einem USB-Stick | Auf diesem Computer |
| Hilft nach einem Fehler | Ja | Ja |
| Hilft, wenn der Computer verloren oder kaputt ist | Ja | Nein |
| Geschützt mit | Ihrer Passphrase | Ihrem Benutzerkonto |

## Eine Sicherungsdatei speichern

Eine Sicherungsdatei enthält ein Unternehmen. Wiederholen Sie die Schritte für jedes Unternehmen.

1. Klicken Sie oben links auf den Namen Ihres Unternehmens. Wenn Sie ein anderes sichern möchten, klicken Sie zuerst daneben auf **Öffnen** und kommen dann hierher zurück.
2. Klicken Sie auf **Unternehmen sichern**.
3. Geben Sie eine **Wiederherstellungs-Passphrase** mit mindestens 12 Zeichen ein und wiederholen Sie sie unter **Passphrase wiederholen**.
4. Klicken Sie auf **Speicherort für die Sicherung auswählen** und wählen Sie einen USB-Stick oder einen anderen Ort, der nicht auf diesem Computer ist.
5. Ändern Sie den Dateinamen so, dass er das Unternehmen und das Datum zeigt, zum Beispiel `studio-atlas-2026-12-28`. Die App schlägt immer denselben Namen vor und überschreibt keine ältere Datei.
6. Speichern Sie.

![Das Formular mit zwei Feldern für die Passphrase und der Schaltfläche „Speicherort für die Sicherung auswählen“](images/backup-save.png)

Die App bestätigt, dass die Sicherung gespeichert ist. Das Datum steht jetzt unter **Letzter Export**.

Neben der Sicherung erscheint eine zweite, kleine Datei. Ihr Name endet mit `.journal-head.json`. Sie enthält eine Prüfzahl und keine Unternehmensdaten. Bewahren Sie beide Dateien zusammen auf. Zum Wiederherstellen brauchen Sie nur die `.opesora`-Datei.

*Ohne die Passphrase kann niemand die Datei öffnen, und wir können Ihnen nicht helfen, wenn Sie sie verlieren.* Schreiben Sie sie auf und bewahren Sie sie an einem anderen Ort auf als die Sicherung.

Speichern Sie am Ende jedes Arbeitstags, an dem Sie etwas geändert haben, eine Sicherung, und immer bevor Sie eine neue Version installieren.

## Ihre Wiederherstellungspunkte prüfen

Die App erstellt von selbst Wiederherstellungspunkte: beim Start, alle 15 Minuten, solange sie geöffnet ist, und beim Schließen. Sie behält bis zu sieben Kopien jedes Unternehmens und lässt eine Kopie aus, wenn sich nichts geändert hat.

1. Klicken Sie oben links auf den Namen Ihres Unternehmens.
2. Klicken Sie auf **Automatische Wiederherstellungspunkte**.
3. Die neueste Kopie steht oben. Dort sollte **Geprüft** stehen. Das bedeutet, dass die App die Kopie noch einmal geöffnet und kontrolliert hat.

![Zwei Wiederherstellungspunkte, beide geprüft, jeweils mit der Schaltfläche „Kopie prüfen“](images/restore-points.png)

Klicken Sie auf **Änderungen jetzt sichern**, um sofort eine Kopie zu erstellen, zum Beispiel bevor Sie etwas Neues ausprobieren.

## Zu einem Wiederherstellungspunkt zurückkehren

Das hilft, wenn Sie im geöffneten Unternehmen einen Fehler gemacht haben.

1. Öffnen Sie **Automatische Wiederherstellungspunkte** wie oben beschrieben.
2. Klicken Sie auf **Kopie prüfen** neben dem Zeitpunkt, zu dem Sie zurückkehren möchten.
3. Vergleichen Sie die beiden Spalten. **Aktuell** ist Ihr Unternehmen jetzt. **Nach Wiederherstellung** ist das, was Sie danach haben.
4. Klicken Sie auf **Wiederherstellung bestätigen**, oder auf **Abbrechen**, um nichts zu ändern.

![Der Vergleich: jetzt ein Verkaufsbeleg, nach der Wiederherstellung keiner](images/restore-review.png)

In diesem Bild würde ein Angebot verschwinden, weil es erst nach der Kopie geschrieben wurde. Alles, was Sie nach der Kopie getan haben, fehlt danach.

## Eine Wiederherstellung rückgängig machen

Die App behält den Stand von vor der Wiederherstellung.

1. Klicken Sie oben links auf den Namen Ihres Unternehmens.
2. Klicken Sie auf **Vorherige Kopie prüfen**.
3. Prüfen Sie die Spalten und klicken Sie auf **Wiederherstellung bestätigen**.

## Aus einer Sicherungsdatei wiederherstellen

Das hilft auf einem neuen Computer oder wenn die Wiederherstellungspunkte weg sind.

1. Klicken Sie auf dem Startbildschirm auf **Aus Datei wiederherstellen**. Wenn Sie schon in der App arbeiten, klicken Sie vorher oben links auf den Namen Ihres Unternehmens.
2. Geben Sie die Passphrase der Sicherung ein.
3. Klicken Sie auf **Sicherung zur Prüfung auswählen** und wählen Sie die `.opesora`-Datei.
4. Prüfen Sie den Namen und die Zahlen. Noch hat sich nichts geändert.
5. Klicken Sie auf **Wiederherstellung bestätigen**.

Wenn das Unternehmen auf diesem Computer noch nicht vorhanden ist, fügt die App es hinzu. Wenn es schon da ist, ersetzt die Sicherung es, und Sie können [das rückgängig machen](#eine-wiederherstellung-rückgängig-machen).
## Ihre Daten mitnehmen

Sie können ein Unternehmen auch als gewöhnliche Dateien speichern, die andere Programme lesen können, zum Beispiel für Ihre Steuerberatung oder für einen Neuanfang.

1. Klicken Sie oben links auf den Namen Ihres Unternehmens.
2. Klicken Sie auf **Alles als Dateien speichern** und wählen Sie einen Ort.

Sie bekommen eine ZIP-Datei mit:

- Tabellen mit Kunden, Lieferanten, Leistungen, Dokumenten, Eingangsrechnungen, Buchungen, Salden und offenen Beträgen (CSV),
- Ihren originalen PDFs, E-Rechnungen, Eingangsrechnungen und Belegen,
- der Excel-Datei `start-again.xlsx`. Die geführte Einrichtung eines neuen Unternehmens [kann sie lesen](import-formats.md). Sie enthält Kunden, Lieferanten, Leistungen, offene Beträge, Bank und Kasse. Alle anderen Salden werden zu einem Betrag.

*Die Dateien sind nicht verschlüsselt, und das ist keine Sicherung.* Nur eine Sicherungsdatei bringt dieselben Bücher mit Verlauf und Nummern zurück.


## Ihre Sicherung testen

Eine Sicherung, die niemand ausprobiert hat, ist nur eine Hoffnung. Machen Sie ab und zu die Schritte 1 bis 4 von [Aus einer Sicherungsdatei wiederherstellen](#aus-einer-sicherungsdatei-wiederherstellen) und klicken Sie dann auf **Abbrechen**. So wissen Sie, dass Datei und Passphrase funktionieren.

## Wenn etwas nicht funktioniert

| Meldung | Was Sie tun können |
| --- | --- |
| **Die Passphrase ist falsch oder die Sicherung ist beschädigt. Prüfen Sie die Passphrase oder wählen Sie eine geprüfte Kopie.** | Geben Sie die Passphrase noch einmal ein. Achten Sie auf Großbuchstaben und die Sprache der Tastatur. Wenn es weiter nicht geht, verwenden Sie eine ältere Sicherung. |
| **Die Passphrasen müssen übereinstimmen.** | Die beiden Felder sind verschieden. Geben Sie beide noch einmal ein. |
| **Automatische Sicherung fehlgeschlagen** | Prüfen Sie, ob die Festplatte voll ist. Klicken Sie dann auf **Sicherung erneut versuchen**. |
| **Beschädigt oder Schlüssel nicht verfügbar** | Diese Kopie lässt sich nicht verwenden. Wählen Sie eine andere oder eine Sicherungsdatei. |
