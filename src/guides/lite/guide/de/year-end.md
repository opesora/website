# Das Jahr abschließen

Am Ende des Jahres erledigen Sie den letzten Monat, prüfen noch einige Dinge und schließen das Jahr ab. Die App überträgt dann den Gewinn des Jahres in den Teil der Bilanz, der dem Inhaber gehört. Das neue Jahr beginnt mit null Erträgen und null Kosten.

Das Jahr in der App ist immer das Kalenderjahr vom 1. Januar bis zum 31. Dezember. Sie können es am 31. Dezember oder später abschließen, zum Beispiel im Februar, wenn alle Rechnungen da sind. Im neuen Jahr können Sie schon arbeiten, bevor Sie das alte abschließen.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde. Verwenden Sie diese Zahlen nicht für eine Steuererklärung oder eine veröffentlichte Bilanz. Gehen Sie die letzten Schritte zusammen mit Ihrer Steuerberatung.

## Das Jahr vorbereiten

Gehen Sie in dieser Reihenfolge vor. Lassen Sie weg, was es in Ihrem Unternehmen nicht gibt.

1. [Gehen Sie den Dezember durch](month-end.md#den-monat-durchgehen) wie jeden anderen Monat, aber sperren Sie ihn nicht.
2. [Buchen Sie die Abschreibung](fixed-assets.md#die-abschreibung-buchen) bis Dezember.
3. [Teilen Sie Rechnungen auf](accruals.md#eine-rechnung-auf-zwei-jahre-aufteilen), die zum Teil für das nächste Jahr gelten, zum Beispiel Versicherungen.
4. [Erfassen Sie Kosten ohne Rechnung](accruals.md#kosten-ohne-rechnung-erfassen) und [bilden Sie Rückstellungen](accruals.md#eine-rückstellung-bilden).
5. [Bewerten Sie offene Beträge](currencies.md#offene-beträge-am-ende-eines-zeitraums-bewerten) in Fremdwährungen zum 31. Dezember.
6. Gehen Sie die Checkliste unten durch.
7. [Lesen Sie die Gewinn- und Verlustrechnung und die Bilanz](reports.md) zum 31. Dezember und zeigen Sie sie Ihrer Steuerberatung.
8. [Speichern Sie eine Sicherungsdatei](backup-restore.md#eine-sicherungsdatei-speichern). Der Abschluss lässt sich nicht rückgängig machen, deshalb ist dieser Schritt wichtig.
9. Schließen Sie das Jahr ab.

Die Schritte 2 bis 4 und die Checkliste brauchen einen deutschen Kontenrahmen. Wenn Ihr Unternehmen die [EÜR](cash-basis.md) verwendet, lassen Sie die Schritte 3, 4, 6 und 7 weg und lesen stattdessen Ihre Einnahmenüberschussrechnung.

## Die Checkliste durchgehen

1. Öffnen Sie **Finanzen → Abschluss → Abgrenzung und Abschluss**.
2. Klicken Sie auf **Checkliste**.
3. Geben Sie das **Geschäftsjahr** ein.
4. Steht in einer Zeile **Offen**, klicken Sie auf **Öffnen** und erledigen Sie den Punkt.

![Die Checkliste für 2026 mit acht Punkten, alle erledigt](images/year-checklist.png)

Wenn alles erledigt ist, sehen Sie **Keine offenen Punkte**.

Die Checkliste weiß nicht alles. Sie findet keine Rechnung, die Sie vergessen haben, und sie merkt nicht, dass eine Versicherungsrechnung zum Teil für das nächste Jahr gilt. Sie hält Sie auch nicht auf: Sie können das Jahr mit offenen Punkten abschließen.

## Das Jahr abschließen

Im Beispiel hatte Studio Atlas 2026 Verkäufe von 2.000 €. Die Kosten waren 300 € für den [Transporter](fixed-assets.md) und 300 € für die [Versicherung](accruals.md). Der Gewinn beträgt 1.400 €.

1. Öffnen Sie **Finanzen → Abschluss → Jahresabschluss**.
2. Geben Sie unter **Sperren bis** den 31.12.2026 ein.
3. Geben Sie in das Feld **Banksaldo am Stichtag** den Saldo aus Ihrem Kontoauszug ein und unter **Gezähltes Bargeld** das Bargeld. Im Beispiel wurde noch nichts bezahlt, deshalb ist beides `0`.
4. Klicken Sie auf **Buchung prüfen**.
5. Prüfen Sie die erste Zeile. Dort sollte **Bank und Kasse abgestimmt** stehen. Wenn nicht, lesen Sie, [was Sie bei einer Differenz tun](month-end.md#wenn-es-eine-differenz-gibt).
6. Vergleichen Sie den Betrag nach **Übertrag in den Gewinnvortrag** mit Ihrer Gewinn- und Verlustrechnung. Hier sind es beide Male 1.400 €.
7. Klicken Sie auf **Zeitraum sperren**. *Das lässt sich nicht rückgängig machen.*

Der *Gewinnvortrag* sind die Gewinne früherer Jahre, die im Unternehmen geblieben sind.

Das Jahr erscheint jetzt unten auf der Seite. Klicken Sie auf **Buchhaltungs-ZIP**, um [die Datei für Ihre Buchhaltung zu speichern](month-end.md#die-datei-für-ihre-buchhaltung-speichern).

Ein Unternehmen mit EÜR schließt das Jahr auf derselben Seite ab. Die App sperrt das Jahr und überträgt nichts.

## Das nächste Jahr beginnen

Sie müssen nichts tun. Es gibt keine Eröffnungsbestände einzugeben.

- Was Sie besitzen und was Sie schulden, läuft ins neue Jahr weiter: die Bank, unbezahlte Ausgangsrechnungen, unbezahlte Eingangsrechnungen, der Transporter.
- Erträge und Kosten beginnen bei null.

Sie können das prüfen. Öffnen Sie **Finanzen → Berichte → Summen und Salden** und geben Sie bei beiden Daten den 1. Januar ein. Im Beispiel beginnt das neue Jahr so:

| Konto | Anfang |
| --- | --- |
| Pkw | 6.900 € |
| Aktive Rechnungsabgrenzung (Versicherung) | 900 € |
| Forderungen aus Lieferungen und Leistungen | 2.380 € |
| Vorsteuer, die Sie zurückbekommen | 1.368 € |
| Verbindlichkeiten aus Lieferungen und Leistungen | −9.768 € |
| Umsatzsteuer, die Sie zahlen | −380 € |
| Gewinnvortrag | −1.400 € |

Zusammen ergeben die Beträge null. Ein Minus bedeutet Haben. Beim Gewinn ist das richtig.

Denken Sie im Januar daran, [zu buchen, was fällig ist](accruals.md#fällige-buchungen-buchen).

## Etwas in einem abgeschlossenen Jahr korrigieren

Ein abgeschlossenes Jahr verhindert jede Buchung mit einem Datum in diesem Jahr. Sie können es nicht wieder öffnen.

- *Ein kleiner Fehler:* Korrigieren Sie ihn im neuen Jahr, wie in [einem gesperrten Monat](month-end.md#etwas-in-einem-gesperrten-monat-korrigieren).
- *Ein großer Fehler, oder die Steuererklärung ist schon abgegeben:* Fragen Sie Ihre Steuerberatung, bevor Sie etwas buchen. Eine Korrektur im neuen Jahr ändert den Gewinn des neuen Jahres, nicht den des alten.
- *Sie haben es sofort bemerkt:* Sie können die [Sicherung](backup-restore.md) von vor dem Abschluss wiederherstellen. Alles, was Sie nach dieser Sicherung getan haben, fehlt dann.

## Wenn etwas nicht klappt

| Meldung | Was Sie tun können |
| --- | --- |
| **Schließen Sie das Geschäftsjahr am 12-31 (MM-TT) ab.** | Geben Sie unter **Sperren bis** den letzten Tag Ihres Geschäftsjahres ein. In Deutschland ist das der 31. Dezember. |
| **Wählen Sie als Stichtag den aktuellen Geschäftstag oder ein früheres Datum.** | Das Jahr ist noch nicht vorbei. |
| **Der Buchungszeitraum ist geschlossen.** | Der Tag ist schon gesperrt. Wenn Sie den 31. Dezember unter **Buchhaltungsübergabe** gesperrt haben, wird der Gewinn übertragen, wenn Sie das nächste Jahr abschließen. |
