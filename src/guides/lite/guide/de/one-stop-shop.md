# Die OSS-Meldung vorbereiten

Wenn Sie digitale Dienstleistungen an Privatkunden in anderen EU-Ländern verkaufen oder ihnen Waren schicken, kann die Umsatzsteuer dem Land des Kunden zustehen. Mit dem One-Stop-Shop (OSS) melden Sie diese Steuer für alle diese Länder in einer einzigen Meldung pro Quartal. Wenn Sie solche Kunden nicht haben, brauchen Sie dieses Kapitel nicht. Fragen Sie Ihre Steuerberatung, ob Ihre Verkäufe hierher gehören und ob Sie registriert sind.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Bevor Sie beginnen

Sie brauchen für jedes Land und jeden Satz einen eigenen [Steuerschlüssel](tax-codes.md). Klicken Sie unter **Einstellungen → Steuerschlüssel** auf **Steuerschlüssel hinzufügen** und wählen Sie:

1. **Behandlung**: **One-Stop-Shop: im EU-Ausland steuerpflichtig**.
2. **Satz %**: den Satz im Land des Kunden. Die App kennt keine ausländischen Sätze. Klären Sie den Satz mit Ihrer Steuerberatung.
3. **Staat des Kunden**.
4. **Art der Leistung**: **Dienstleistungen** oder **Waren aus Deutschland**.
5. **Art des Satzes**: **Regelsteuersatz** oder **Ermäßigter Satz**.

Verwenden Sie diesen Schlüssel auf der Testrechnung. Tragen Sie beim Kunden im [Verzeichnis](customers-suppliers.md) ein Land ein.

Probieren Sie das in einem Unternehmen ohne Nummernkreise aus. Sobald Sie [Nummernkreise](e-invoices.md#eigene-e-rechnungen-vorbereiten) gespeichert haben, lehnt die App Rechnungen mit einem ausländischen Satz ab.

## Die Schwelle von 10.000 € ansehen

1. Öffnen Sie **Finanzen → Berichte → Meldungen und DATEV**.
2. Klicken Sie auf **One-Stop-Shop**.
3. Klicken Sie auf **Zurück** oder **Weiter**, bis das Quartal stimmt.
4. Lesen Sie die Tabelle unter **Schwelle von 10.000 €**. Sie zeigt die gezählten Umsätze dieses Jahres und des Vorjahres.

Die App zählt Umsätze mit einem One-Stop-Shop-Schlüssel und Umsätze mit deutscher Steuer an Kunden in anderen EU-Ländern, die keine USt-IdNr. haben. Einen Kunden ohne Land zählt sie nicht. Sie vergleicht nur die Summe mit dem Betrag. Ihre Steuerberatung entscheidet, welche Umsätze zählen und welches Land die Steuer bekommt.

Hinweise unter der Tabelle nennen Belege, die Sie prüfen sollten:

- Umsätze mit deutscher Steuer an Kunden in anderen EU-Ländern.
- One-Stop-Shop-Umsätze an Kunden mit USt-IdNr. Verkäufe an Unternehmen gehören nicht hierher.
- Belege in Fremdwährung. Die App verwendet den Kurs des Belegs. Auf dem Bildschirm steht, dass für die Meldung der Kurs der Europäischen Zentralbank vom letzten Tag des Quartals nötig ist.

## Die Datei speichern

1. Prüfen Sie die Tabelle **Umsätze des Quartals**. Klicken Sie auf ein Land, um die Belege zu sehen.
2. Prüfen Sie **Zu zahlen für das Quartal**.
3. Klicken Sie auf **Importdatei speichern**.

Für Ihre eigene Kontrolle speichern die Schaltflächen CSV und XLSX eine Tabelle mit denselben Werten, jedem Beleg, der Schwelle und den Berichtigungen.

Hat das Quartal keine Umsätze und keine Berichtigungen, gibt es keine Datei. Auf dem Bildschirm steht dann, dass ein registriertes Unternehmen trotzdem eine Nullmeldung im Portal abgeben muss.

## Was die Datei enthält

Für Ihre Steuerberatung. Die Datei ist für den Import in das Formular des Bundeszentralamts für Steuern (BZSt) geschrieben. Dieser Import wurde nicht getestet.

- *Name:* `OSS_ENTWURF_2026-10-01_2026-12-31.csv`, mit dem ersten und letzten Tag des Quartals.
- *Format:* Text mit Kommas zwischen den Spalten und einem Punkt in Beträgen. Die erste Zeile ist `#v2.0`. Überschriften gibt es nicht.

Die erste Zahl einer Zeile sagt, was die Zeile bedeutet:

| Zeile | Spalten nach der Zahl | Beispiel |
| --- | --- | --- |
| 1 | Land mit Umsätzen oder Berichtigungen | `1,FR` |
| 2 | Dienstleistungen: Land, Art des Satzes, Satz, Betrag ohne Steuer, Steuer | `2,FR,STANDARD,20.00,1000.00,200.00` |
| 3 | Waren aus Deutschland: dieselben Spalten | `3,EL,STANDARD,24.00,250.00,60.00` |
| 6 | Berichtigung: Land, Jahr, Quartal, bisherige Steuer, richtige Steuer | `6,FR,2026,4,200.00,180.00` |

- *Enthalten:* alle Umsätze des Quartals mit einem One-Stop-Shop-Schlüssel. Es zählt das Datum der Rechnung, auch wenn die deutsche Umsatzsteuer erst mit der Zahlung fällig wird.
- *Berichtigungen:* Eine Gutschrift zu einer Rechnung aus einem früheren Quartal wird eine Zeile 6. Die Datei des früheren Quartals ändert sie nicht.
- *Nicht enthalten:* Ihr Name und Ihre USt-IdNr., Namen der Kunden, Belegnummern, Waren, die aus einem anderen Land verschickt werden, und Umsätze einer Niederlassung im Ausland. Berichtigungen von Quartalen, die mehr als drei Jahre zurückliegen, sind auf dem Bildschirm gekennzeichnet, stehen aber nicht in der Datei.

## Die Meldung mit den Büchern vergleichen

1. Sehen Sie sich in den [Werten zur Voranmeldung](vat-return.md) für dasselbe Quartal die Kennzahl 45 an. Dort stehen die Beträge ohne Steuer, zusammen mit anderen Umsätzen, die in Deutschland nicht steuerbar sind. Die ausländische Steuer steht nicht in der deutschen Voranmeldung.
2. Vergleichen Sie unter **Finanzen → Berichte → Umsatzsteuerübersicht** für dasselbe Quartal **Steuer für andere EU-Staaten**. Eine Gutschrift zu einem früheren Quartal zählt dort in dem Quartal, in dem sie geschrieben wurde.

## Die Datei Ihrer Steuerberatung übergeben

Sagen Sie, dass die Datei ein ungeprüfter Entwurf ist. Bitten Sie die Steuerberatung zu prüfen:

- jeden ausländischen Satz und ob es der Regelsteuersatz oder ein ermäßigter Satz ist
- ob die Kunden Privatkunden sind und in welchem Land sie wohnen
- die Schwelle, vor allem, wenn Sie auch außerhalb dieser App verkaufen
- Belege in Fremdwährung

## Bekannte Grenzen

- Die App merkt sich nicht, welche Meldung Sie abgegeben haben. Die Steuer eines früheren Quartals entnimmt sie ihren eigenen Büchern.
- Ein Verkauf mit einem falschen Steuerschlüssel steht nicht in der Tabelle. Die App kann nur einige davon finden.
- Bei der Schwelle kann die App nicht erkennen, welche Dienstleistungen zählen.
