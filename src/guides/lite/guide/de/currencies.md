# Mit Fremdwährungen arbeiten

Sie brauchen dieses Kapitel nur, wenn Sie Rechnungen in einer anderen Währung als dem Euro schreiben, solche Rechnungen bekommen oder Geld in einer anderen Währung besitzen. Wenn nicht, überspringen Sie es. In Ihren Büchern fehlt dann nichts.

Ihre Bücher bleiben immer in Euro. Die App speichert zu jedem Beleg in Fremdwährung zwei Beträge: den Betrag in der eigenen Währung und den Wert in Euro. Ein *Wechselkurs* verbindet beide. Die App schreibt ihn als fremden Betrag für einen Euro, zum Beispiel 1 EUR = 1,2 USD.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Eine Währung einschalten

Das kann nur der Inhaber.

1. Öffnen Sie **Finanzen → Währungen**.
2. Klicken Sie auf **Währungen auswählen**.
3. Setzen Sie Häkchen bei den Währungen, die Sie verwenden, zum Beispiel USD.
4. Wenn Sie **Kurs für die Umsatzsteuer** sehen, lesen Sie zuerst den nächsten Absatz.
5. Klicken Sie auf **Speichern**.

**Kurs für die Umsatzsteuer** erscheint bei einem Unternehmen in Deutschland. **Monatlicher Durchschnittskurs des BMF** ist die normale Wahl. Das Bundesfinanzministerium (BMF) veröffentlicht einen Durchschnittskurs pro Monat, nachdem der Monat zu Ende ist. Mit **Tageskurs (Genehmigung des Finanzamts nötig)** verwenden Sie den Kurs des Tages. Fragen Sie Ihre Steuerberatung, bevor Sie das wählen.

## Einen Wechselkurs speichern

1. Öffnen Sie **Finanzen → Währungen**.
2. Wählen Sie unter **Wechselkurse** die **Währung**.
3. Wählen Sie die **Quelle**, also woher Sie den Kurs haben.
4. Geben Sie den Tag ein, bei einem Monatsdurchschnitt den Monat.
5. Geben Sie ein, wie viel fremdes Geld Sie für einen Euro bekommen, zum Beispiel `1,2`.
6. Klicken Sie auf **Kurs speichern**.

| Quelle | Wann |
| --- | --- |
| **EZB** | Der Tageskurs der Europäischen Zentralbank |
| **BMF-Monatsdurchschnitt** | Der Monatsdurchschnitt des Bundesfinanzministeriums |
| **Bankkurs** | Der Kurs auf Ihrem Kontoauszug |
| **Eigener Kurs** | Jeder andere Kurs |

**Aktuelle EZB-Kurse abrufen** fragt bei der Europäischen Zentralbank die neuesten Kurse ab. Die App tut das nur, wenn Sie auf die Schaltfläche klicken. Sie zeigt Ihnen die Kurse zuerst. Mit **Diese Kurse speichern** übernehmen Sie sie.

Wenn Sie einen Kurs später entfernen oder ändern, behalten bereits ausgestellte Belege den alten.

## Eine Testrechnung in einer anderen Währung schreiben

In diesem Beispiel arbeitet Studio Atlas für Harbor Inc und berechnet 1.200 $. Der Monatsdurchschnitt für November 2026 beträgt 1,2 USD für einen Euro. Damit die Zahlen einfach bleiben, enthält die Rechnung keine Umsatzsteuer.

1. Beginnen Sie eine [neue Rechnung](invoices.md) und wählen Sie den Kunden. Harbor Inc sitzt in den USA, deshalb schlägt die App keine Steuer vor.
2. Wählen Sie unter **Währung** USD.
3. Geben Sie die Leistung mit dem Preis `1200` ein und speichern Sie.
4. Klicken Sie auf **Testrechnung ausstellen** und prüfen Sie das Datum.
5. Prüfen Sie den Kurs. Die App verwendet den Monatsdurchschnitt, den Sie für den Monat der Leistung gespeichert haben.
6. Klicken Sie auf **Buchung prüfen**. Unter **In den Büchern** sehen Sie 1.000,00 €, denn 1.200 ÷ 1,2 = 1.000.
7. Klicken Sie auf **Testbuchung bestätigen**.

Wenn ein Kunde immer in derselben Währung zahlt, legen Sie beim Kunden die **Übliche Währung** fest.

## Die Zahlung erfassen und die Differenz sehen

Wenn der Kunde zahlt, hat sich der Kurs geändert. Die 1.200 $ kommen als 960 € auf Ihrem Eurokonto an. Sie haben 1.000 € erwartet, also haben Sie 40 € verloren. Das ist ein *Kursverlust*. Kommt mehr an, ist es ein *Kursgewinn*. In beiden Fällen hat der Kunde vollständig bezahlt.

1. Öffnen Sie die Rechnung und klicken Sie auf **Zahlung erfassen**.
2. Geben Sie das Datum und eine Referenz ein.
3. Der **Bruttobetrag** ist `1200` in USD.
4. Geben Sie unter **Betrag auf dem Geldkonto** ein, was in Euro angekommen ist: `960`.
5. Klicken Sie auf **Buchung prüfen**.

![Die Prüfung: Bank 960 und Aufwendungen aus Währungsumrechnung 40 im Soll, Offen 1.000 im Haben](images/currency-receipt.png)

6. Vergleichen Sie die drei Zeilen mit Ihrem Kontoauszug und klicken Sie auf **Testbuchung bestätigen**.

Auf der Rechnung ist jetzt nichts mehr offen, und die 40 € stehen als Kosten in Ihrer [Gewinn- und Verlustrechnung](reports.md).

Wenn Sie ein Bankkonto in Dollar haben, fügen Sie es unter **Finanzen → Geldkonten** mit seiner Währung hinzu. Die App fragt dann nach dem Kurs des Tages und nicht nach einem Betrag in Euro.

## Offene Beträge am Ende eines Zeitraums bewerten

Das brauchen Sie nur, wenn an dem Tag, für den Sie eine Bilanz erstellen, noch eine Rechnung in Fremdwährung offen ist oder Sie fremdes Geld besitzen. Die App zeigt dann, was es zum Kurs *dieses* Tages wert ist.

Im Beispiel ist die Rechnung über 1.200 $ am 30. November noch offen. Der Kurs an diesem Tag beträgt 1,25.

1. Öffnen Sie **Finanzen → Währungen**.
2. Klicken Sie auf **Offene Beträge bewerten**.
3. Geben Sie das **Datum** ein, hier 30.11.2026.
4. Wählen Sie **Bankkurs** und geben Sie `1,25` ein.
5. Klicken Sie auf **Buchung prüfen**.

![Die Prüfung: Die Rechnung war 1.000 Euro wert und ist jetzt 960 wert, mit einer Buchung am 30. November und der Gegenbuchung am 1. Dezember](images/currency-valuation.png)

6. Klicken Sie auf **Testbuchung bestätigen**.

Am 30. November zählt die Rechnung mit 960 €. Am nächsten Tag kehrt die App die Buchung um, und die Rechnung steht wieder bei 1.000 €. Das ist Absicht: Die tatsächliche Differenz wird nur einmal gebucht, nämlich wenn der Kunde zahlt. Bankkonten in Fremdwährung behalten den neuen Wert.

Wenn Sie sich geirrt haben, öffnen Sie unten auf der Seite die Zeile der Bewertung und klicken Sie auf **Bewertung zurücknehmen**. Das geht nur bei der letzten Bewertung und nur, solange ihr Zeitraum offen ist.

## Was in einer anderen Währung nicht geht

- Lagerbestellungen sowie Eingangs- und Ausgangsrechnungen für Lagerware gibt es nur in Euro.
- Ein Beleg hat eine Währung und einen Kurs. Eine Zahlung begleicht Belege in einer Währung.
- Berichte sind in Euro.

## Wenn etwas nicht klappt

| Meldung | Was Sie tun können |
| --- | --- |
| **Fügen Sie diese Währung zuerst unter Währungen hinzu.** | [Schalten Sie die Währung ein](#eine-währung-einschalten). |
| **Für … ist kein Durchschnittskurs für … gespeichert. Tragen Sie ihn unter Währungen ein.** | Speichern Sie den Durchschnitt für den Monat, in dem die Leistung erbracht wurde. Ist der Monat noch nicht zu Ende, gibt es noch keinen Durchschnitt. |
| **Verwenden Sie einen Kurs dieses Tages oder der sieben Tage davor. Ein Monatsdurchschnitt gilt nur für Belege.** | Geben Sie für eine Zahlung oder eine Bewertung einen Kurs dieses Tages ein. |
| **Gleichen Sie zuerst die offenen Posten aus und archivieren Sie die Geldkonten in dieser Währung.** | Sie können eine Währung nicht ausschalten, solange sie noch verwendet wird. |
