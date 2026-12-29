# Eine Buchung nachsehen und korrigieren

Eine *Buchung* ist ein Eintrag in Ihren Büchern. Jede Buchung hat mindestens zwei Zeilen: Ein Konto bekommt den Betrag im *Soll*, ein anderes im *Haben*. Beide Seiten sind immer gleich. Sie schreiben diese Zeilen nicht selbst. Die App schreibt sie, wenn Sie eine Rechnung, eine Eingangsrechnung oder eine Zahlung bestätigen.

Sie brauchen dieses Kapitel, wenn Sie wissen möchten, woher eine Zahl kommt, oder wenn etwas auf dem falschen Konto steht.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Eine Buchung nach Datum suchen

Das *Journal* zeigt alle Buchungen in der Reihenfolge ihres Datums.

1. Öffnen Sie **Finanzen → Bücher → Journal**.
2. Geben Sie **Von** und **Bis** ein.
3. Klicken Sie auf eine Zeile, um ihre Konten zu sehen.

![Das Journal vom November mit einer Testrechnung über 1.190 und einer Eingangsrechnung über 119, jeweils mit ihren Konten](images/journal.png)

So hat die App die beiden Beispiele aus dem Kapitel über [Steuerschlüssel](tax-codes.md#einen-steuerschlüssel-verwenden) gebucht:

| Buchung | Soll | Haben |
| --- | --- | --- |
| Testrechnung, 1.000 € plus 190 € Umsatzsteuer | Der Kunde schuldet Ihnen 1.190 € | Erlöse 1.000 €, Umsatzsteuer, die Sie schulden, 190 € |
| Lieferantenrechnung, 100 € plus 19 € Umsatzsteuer | Bürobedarf 100 €, Vorsteuer, die Sie zurückbekommen, 19 € | Sie schulden dem Lieferanten 119 € |

Klicken Sie auf **Ursprung**, um die Rechnung hinter einer Buchung zu öffnen. **Details anzeigen** zeigt sie am Rand, sodass Sie an Ihrer Stelle bleiben.

Die Nummern vor den Namen, zum Beispiel 1400, gehören zum deutschen [Kontenrahmen](chart.md). Ein Unternehmen ohne Kontenrahmen sieht nur Namen.

## Ein einzelnes Konto ansehen

Das *Hauptbuch* zeigt dieselben Buchungen, nach Konten sortiert.

1. Öffnen Sie **Finanzen → Bücher → Hauptbuch**.
2. Geben Sie **Von** und **Bis** ein.
3. Wählen Sie das **Konto**, zum Beispiel die Bank.

Sie sehen den Wert am Anfang, jede Buchung und den Saldo (den Stand des Kontos) danach. Der letzte Saldo der Bank sollte mit Ihrem Kontoauszug übereinstimmen. Wenn nicht, lesen Sie [Einen Kontoauszug importieren und Zahlungen abgleichen](bank.md).

## Den richtigen Weg für eine Korrektur wählen

Die App ändert oder löscht nie eine Buchung. Sie fügen eine zweite hinzu, die die erste korrigiert. Beide bleiben sichtbar, damit jeder nachvollziehen kann, was passiert ist.

| Was falsch ist | Was Sie tun können |
| --- | --- |
| Eine Testrechnung | [Gutschrift schreiben oder stornieren](invoices.md) |
| Eine Lieferantenrechnung | [Eine Gutschrift zur Rechnung erfassen](bills.md) |
| Eine Zahlung | Stornieren Sie sie in der Rechnung, zu der sie gehört |
| Eine Abschreibung oder ein Anlagegut | [In der Liste der Anlagegüter zurücknehmen](fixed-assets.md#einen-fehler-korrigieren) |
| Kosten stehen auf dem falschen Konto, aber der Betrag stimmt | [Eine Umbuchung schreiben](#einen-betrag-auf-ein-anderes-konto-umbuchen) |

## Einen Betrag auf ein anderes Konto umbuchen

Eine *Umbuchung* ist eine Buchung, die Sie von Hand schreiben. In diesem Beispiel wurden 100 € als Bürobedarf gebucht, es waren aber Reisekosten. Das Beispiel verwendet die Konten von SKR03.

1. Öffnen Sie **Finanzen → Bücher → Umbuchungen**.
2. Geben Sie das **Datum** ein, hier 15.11.2026.
3. Wählen Sie unter **Soll** das Konto, auf das die Kosten gehören: 4660, Reisekosten Arbeitnehmer.
4. Wählen Sie unter **Haben** das Konto, auf dem sie jetzt stehen: 4930, Bürobedarf.
5. Geben Sie den **Betrag** ein: `100`.
6. Geben Sie einen **Grund** ein, den Sie auch in einem Jahr noch verstehen: `Rechnung P-1 war für eine Reise`.
7. Klicken Sie auf **Buchung prüfen**. Prüfen Sie beide Zeilen.
8. Klicken Sie auf **Testbuchung bestätigen**.

Der Gewinn ändert sich nicht. Die Kosten wandern nur von einer Zeile in eine andere.

Bank, Kasse, Steuer, Kunden und Lieferanten finden Sie in den beiden Listen nicht. Die App führt diese Konten selbst. Korrigieren Sie sie deshalb über den Beleg. Wenn Sie nicht sicher sind, was Soll und was Haben ist, hilft diese Regel: Kosten stehen im Soll. Das Konto, das die Kosten bekommen soll, kommt also ins Soll.

## Eine Umbuchung zurücknehmen

Schreiben Sie dieselbe Umbuchung noch einmal, aber vertauschen Sie die beiden Konten. Geben Sie als Grund die Nummer der ersten ein. Die App zeigt die Nummer, zum Beispiel `TEST-ADJ-11`, unter dem Formular.

## Wenn etwas nicht klappt

| Meldung | Was Sie tun können |
| --- | --- |
| **Der Buchungszeitraum ist geschlossen.** | Der Monat ist gesperrt. Verwenden Sie ein Datum nach der Sperre. Siehe [Einen Monat abschließen](month-end.md#etwas-in-einem-gesperrten-monat-korrigieren). |
| **Wählen Sie zwei unterschiedliche Korrekturkonten. Verwenden Sie für Sammelkonten den ursprünglichen Buchungsablauf.** | Wählen Sie zwei verschiedene Konten. Korrigieren Sie Bank, Steuer, Kunden und Lieferanten über ihre Belege. |
| Eine Meldung, dass das Anlagenverzeichnis das Konto führt | Korrigieren Sie das in der [Liste der Anlagegüter](fixed-assets.md). Sie finden diese Seite unter **Finanzen → Abschluss**, nicht unter Bücher, wie die Meldung sagt. |
