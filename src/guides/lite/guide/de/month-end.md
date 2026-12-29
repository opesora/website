# Einen Monat abschließen und an die Buchhaltung übergeben

Am Ende eines Monats prüfen Sie, ob alles erfasst ist, sperren den Monat und speichern eine Datei für Ihre Buchhaltung. Ein *gesperrter* Monat kann sich nicht mehr ändern. Ihre Buchhaltung kann sich dann auf die Zahlen verlassen.

Sie müssen nicht jeden Monat sperren. Wenn Sie wenige Buchungen haben, genügt einmal im Quartal. Fragen Sie Ihre Buchhaltung, was ihr lieber ist.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde. Sie sendet die Datei auch nicht an Ihre Buchhaltung. Das tun Sie selbst.

## Den Monat durchgehen

Gehen Sie in dieser Reihenfolge vor. Lassen Sie weg, was es in Ihrem Unternehmen nicht gibt.

1. [Stellen Sie alle Testrechnungen aus](invoices.md), die zur Arbeit des Monats gehören.
2. [Erfassen Sie alle Lieferantenrechnungen und Ausgaben](bills.md).
3. [Importieren Sie den Kontoauszug](bank.md) bis zum letzten Tag und ordnen Sie jede Zeile zu.
4. [Zählen Sie das Bargeld](cash-count.md) am letzten Tag.
5. [Buchen Sie, was fällig ist](accruals.md#fällige-buchungen-buchen), wenn Sie Abgrenzungen oder Dauerbuchungen haben.
6. [Buchen Sie die Abschreibung](fixed-assets.md#die-abschreibung-buchen), wenn Sie das jeden Monat tun.
7. [Bewerten Sie offene Beträge](currencies.md#offene-beträge-am-ende-eines-zeitraums-bewerten) in Fremdwährungen, wenn Ihre Buchhaltung das jeden Monat möchte.
8. [Lesen Sie die Umsatzsteuerübersicht](tax-codes.md#die-umsatzsteuerübersicht-lesen). Sie sollte mit den Steuerkonten übereinstimmen.
9. [Lesen Sie die Gewinn- und Verlustrechnung](reports.md#sehen-ob-sie-geld-verdient-haben). Kommt Ihnen das Ergebnis richtig vor?
10. [Speichern Sie eine Sicherungsdatei](backup-restore.md#eine-sicherungsdatei-speichern).
11. Sperren Sie den Monat, wie unten beschrieben.

Wenn etwas in dieser Liste falsch aussieht, korrigieren Sie es, *bevor* Sie den Monat sperren. Dann ist es einfacher.

## Den Monat sperren

Das ist der November 2026 im Beispielunternehmen. Es hat eine Testrechnung über 500 € geschrieben und eine Rechnung über 100 € bezahlt. Beides lief über die Bank, deshalb endet der Kontoauszug mit 400 €.

1. Öffnen Sie **Finanzen → Buchhaltungsübergabe**.
2. Geben Sie unter **Sperren bis** den letzten Tag des Monats ein, hier 30.11.2026. Er darf nicht nach dem heutigen Tag liegen.
3. Übertragen Sie den letzten Saldo Ihres Kontoauszugs in das Feld **Banksaldo am Stichtag**: `400`.
4. Geben Sie unter **Gezähltes Bargeld** das gezählte Bargeld ein: `0`. Wenn Sie mehrere Bankkonten oder Kassen haben, füllen Sie für jede ein Feld aus.
5. Klicken Sie auf **Buchung prüfen**.

![Die Prüfung: Bank und Kasse abgestimmt, nichts offen, Bank 400 und keine Differenzen](images/month-review.png)

6. Prüfen Sie die erste Zeile. Dort sollte **Bank und Kasse abgestimmt** stehen. Das bedeutet: Bank und Kasse sind in Ihren Büchern und in Wirklichkeit gleich, und keine Bankzeile ist übrig.
7. Prüfen Sie, ob **Bankdifferenz** und **Kassendifferenz** 0,00 € betragen.
8. Klicken Sie auf **Zeitraum sperren**. *Das lässt sich nicht rückgängig machen.* Wenn Sie nicht sicher sind, klicken Sie auf **Abbrechen**.

**Gesperrt bis** zeigt oben jetzt das Datum.

### Wenn es eine Differenz gibt

Klicken Sie auf **Abbrechen** und suchen Sie zuerst den Grund. Meist fehlt eine Rechnung, eine Zahlung oder eine Bankgebühr. Wenn Sie den Grund kennen und ihn jetzt nicht beseitigen können, schreiben Sie ihn unter **Abweichungen erklären** auf. Die App sperrt den Monat dann trotzdem und meldet **Erläuterte Differenzen verbleiben**.

### Sperren Sie den 31. Dezember nicht hier

Verwenden Sie für den letzten Monat des Jahres [Das Jahr abschließen](year-end.md). Wenn Sie den 31. Dezember auf dieser Seite sperren, kann die App den Gewinn nicht mehr zu diesem Tag übertragen.

## Die Datei für Ihre Buchhaltung speichern

Nach dem Sperren erscheint der Monat unten auf der Seite.

1. Wenn Ihre Buchhaltung mit DATEV arbeitet, setzen Sie ein Häkchen bei **DATEV-Buchungsstapel in das Steuerberater-ZIP aufnehmen**. Dafür brauchen Sie zuerst die [DATEV-Einstellungen](datev.md).
2. Klicken Sie auf **Buchhaltungs-ZIP** und wählen Sie, wo die Datei gespeichert wird.
3. Geben Sie die Datei Ihrer Buchhaltung.

| Datei | Was darin ist |
| --- | --- |
| **Buchhaltungs-ZIP** | Die Originale der Eingangsrechnungen, die PDFs Ihrer Testrechnungen, Bankzeilen, offene Beträge und alle Buchungen mit Konten und Umsatzsteuer |
| **Beleg-ZIP** | Die Belege und Listen, ohne die Buchungen und die Angaben zur Umsatzsteuer |

*Die Datei hat kein Passwort.* Sie enthält Ihre Belege und Namen. Senden Sie sie nicht mit einer normalen E-Mail. Wählen Sie einen geschützten Weg, zum Beispiel einen USB-Stick oder den Austauschordner Ihrer Buchhaltung.

Sie können die Datei jederzeit noch einmal speichern. Die Schaltflächen bleiben auf der Seite.

## Was ein gesperrter Monat verhindert

Niemand kann mit einem Datum im gesperrten Zeitraum etwas hinzufügen, stornieren oder korrigieren. Wenn Sie es versuchen, meldet die App **Der Buchungszeitraum ist geschlossen.** Lesen, drucken und exportieren können Sie weiterhin alles.

## Etwas in einem gesperrten Monat korrigieren

Sie buchen die Korrektur in einem Monat, der noch offen ist. Die gesperrten Zahlen bleiben, wie sie sind, und die Korrektur ist im neuen Monat sichtbar.

Im Beispiel bekommt die Bäckerei einen Nachlass von 50 € auf die Rechnung vom November, nachdem der November gesperrt ist:

1. Öffnen Sie die Rechnung und klicken Sie auf **Gutschrift**.
2. Geben Sie ein Datum nach der Sperre ein, hier 01.12.2026. Mit dem 30. November lehnt die App ab.
3. Geben Sie den Betrag, eine Referenz und den Grund ein.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

| Was falsch ist | Was Sie tun können, mit einem Datum in einem offenen Monat |
| --- | --- |
| Eine Testrechnung | [Gutschrift schreiben oder stornieren](invoices.md) |
| Eine Eingangsrechnung wurde falsch erfasst | [Eine Gutschrift zur Rechnung erfassen](bills.md), dann die Rechnung neu erfassen |
| Eine Eingangsrechnung wurde vergessen | Erfassen Sie sie mit einem Datum im offenen Monat und sagen Sie es Ihrer Buchhaltung |
| Kosten stehen auf dem falschen Konto | [Eine Umbuchung schreiben](ledger.md#einen-betrag-auf-ein-anderes-konto-umbuchen) |

Wenn Ihre Buchhaltung die Datei schon hat, sagen Sie ihr, was Sie korrigiert haben. Die Korrektur kann die Umsatzsteuer eines Monats ändern, für den Sie schon eine Meldung abgegeben haben.

## Wenn etwas nicht klappt

| Meldung | Was Sie tun können |
| --- | --- |
| **Wählen Sie als Stichtag den aktuellen Geschäftstag oder ein früheres Datum.** | Das Datum liegt in der Zukunft. |
| **Begründen Sie alle nicht zugeordneten Positionen und Bank- oder Kassendifferenzen.** | Gehen Sie zu [Zahlungen abgleichen](bank.md) und erledigen Sie die offenen Zeilen, oder schreiben Sie den Grund unter **Abweichungen erklären** auf. |
| **Erstellen Sie alle PDFs für ausgestellte Belege vor der Übergabe.** | Öffnen Sie die Rechnung und erstellen Sie ihr PDF. |
| **Keine Daten zur Übergabe. Wählen Sie einen Zeitraum mit Buchungen.** | In diesem Zeitraum gibt es keine Buchung. Sie müssen ihn nicht sperren. |
| **Lohnabrechnung ausstehend. Vor dem Abschluss mit dem Inhaber klären. Danach ist die Buchung nur in einer offenen Periode möglich.** | Schließen Sie zuerst die [Datei für die Lohnabrechnung](people.md) ab. |
