# Waren einkaufen, lagern und verkaufen

Dieser Teil ist für Sie, wenn Sie Waren aufbewahren und wissen möchten, wie viele Sie haben. Wenn Sie etwas nur für einen Auftrag kaufen, brauchen Sie ihn nicht. Dann reicht eine [Eingangsrechnung](bills.md).

Es ist ein einfaches Lager zum Testen: nur ganze Stücke, ein Lagerort und ein fester Stückpreis für jeden Artikel. Ein Auftrag hat nur einen Artikel. Für drei verschiedene Artikel schreiben Sie drei Aufträge.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

Wenn Sie **Lager** nicht im Menü sehen, klicken Sie auf **Weitere Bereiche**, oder [blenden Sie das Modul ein](find-your-way.md#nur-anzeigen-was-sie-brauchen).

## So funktioniert es

| Schritt | Einkaufen | Verkaufen |
| --- | --- | --- |
| 1. Sie einigen sich | Bestellung | Kundenauftrag |
| 2. Die Ware bewegt sich | **Wareneingang** | **Warenausgang** |
| 3. Das Papier folgt | **Rechnung abgleichen** | **Lieferung abrechnen** |

Nur Schritt 2 ändert die Stückzahl. In jedem Formular klicken Sie auf **Vorschau**, prüfen das Ergebnis und klicken auf **Bestätigen**.

## Einen Lagerartikel anlegen

1. Öffnen Sie **Lager → Bestände** und klicken Sie auf **Neuer Artikel**.
2. Geben Sie eine eigene **Referenz** ein, zum Beispiel `ST-1`.
3. Füllen Sie die Felder **Code** und **Name** aus, zum Beispiel `LAMP` und `Desk lamp`.
4. Geben Sie unter **Fester Stückpreis** ein, was ein Stück Sie im Einkauf kostet. *Sie können den Preis später nicht ändern*, und jeder Einkauf muss diesen Preis haben.
5. Geben Sie unter **Meldebestand** die Stückzahl ein, bei der Sie nachkaufen möchten. Die Liste zeigt dann **Nachbestellen**.
6. Klicken Sie auf **Vorschau** und **Bestätigen**.

Der neue Artikel hat null Stück. Wenn Sie schon welche haben, öffnen Sie den Artikel und klicken Sie auf **Inventur**. Geben Sie eine **Referenz**, die Stückzahl und den Grund ein.

## Waren einkaufen

1. Öffnen Sie **Lager → Bestellungen** und klicken Sie auf **Neuer Auftrag**.
2. Geben Sie eine **Referenz** ein, wählen Sie unter **Lieferant**, bei wem Sie kaufen, wählen Sie den Artikel und geben Sie die Menge ein. Bestätigen Sie.
3. Wenn die Ware kommt, öffnen Sie die Bestellung und klicken Sie auf **Wareneingang**. Geben Sie ein, wie viele Stück gekommen sind, und schreiben Sie die Nummer des Lieferscheins unter **Nachweis**. Bestätigen Sie.
4. Wenn die Rechnung kommt, klicken Sie auf **Rechnung abgleichen**. Geben Sie die Rechnungsnummer ein, prüfen Sie den **Steuerschlüssel** und wählen Sie die Rechnung als **Originaldatei**. Bestätigen Sie.

![Eine Bestellung: zehn Lampen bestellt, sechs erhalten, vier fehlen noch](images/purchase-order.png)

Die Ware darf in mehreren Teilen kommen. **Offen** zeigt, was noch fehlt. Wenn der Rest nie kommt, klicken Sie auf **Rest stornieren**.

Geben Sie dieselbe Rechnung nicht noch einmal unter **Einkauf** ein. Die App hat sie schon gebucht. Klicken Sie in der Bestellung auf die Rechnungsnummer, um [die Zahlung zu erfassen](bills.md#eine-zahlung-erfassen).

## Waren verkaufen

1. Öffnen Sie **Lager → Kundenaufträge** und klicken Sie auf **Neuer Auftrag**.
2. Geben Sie eine **Referenz** ein, wählen Sie unter **Kunde**, wer kauft, wählen Sie den Artikel und geben Sie die Menge und den Preis ohne Steuer ein. Bestätigen Sie.
3. Wenn Sie die Ware übergeben, klicken Sie auf **Warenausgang** und geben Sie den Nachweis ein, zum Beispiel `Signed delivery note`. Bestätigen Sie.
4. Klicken Sie auf **Lieferung abrechnen**, prüfen Sie den **Steuerschlüssel** und bestätigen Sie.

Die Testrechnung bekommt die nächste Nummer. Klicken Sie darauf, um die Rechnung zu öffnen, das PDF zu drucken und [den Zahlungseingang zu erfassen](invoices.md#geld-vom-kunden-erfassen).

In beiden Formularen schlägt die App eine Steuer vor. Prüfen Sie sie. Lesen Sie dazu, [wie die App die Steuer wählt](tax-codes.md#wie-die-app-die-steuer-wählt).

## Waren zurücknehmen

1. Öffnen Sie den Auftrag und klicken Sie auf **Retoure**.
2. Wählen Sie die Rechnung, die zur Ware gehört, geben Sie die Menge und den **Grund** ein und bestätigen Sie.

Die App ändert den Bestand und schreibt die Gutschrift in einem Schritt. Machen Sie das nur bei Waren, die sich wieder verkaufen lassen. Schreiben Sie dafür keine eigene Gutschrift.

## Ihren Bestand zählen

1. Öffnen Sie **Lager → Bestände** und klicken Sie auf den Code des Artikels.
2. Klicken Sie auf **Inventur** und geben Sie eine **Referenz**, die gezählte Stückzahl und den **Grund** ein.
3. Klicken Sie auf **Vorschau**. Sie sehen die Differenz und ihren Wert. Klicken Sie auf **Bestätigen**.

## Wenn etwas nicht klappt

| Sie sehen | Was Sie tun können |
| --- | --- |
| *Der Einkaufspreis weicht von den festen Bestandskosten ab. Verwenden Sie die festen Bestandskosten.* | Die App kann nicht zu einem anderen Preis einkaufen. Legen Sie für den neuen Preis einen neuen Artikel mit neuem Code an. |
| *Der Bestand reicht nicht aus oder die Bestandsgrenze ist überschritten.* | Sie möchten mehr Stück liefern, als Sie haben. Buchen Sie zuerst den Wareneingang, oder zählen Sie noch einmal. |
| *Verwenden Sie für den Auftrag und die Lagerbewegungen chronologische Daten.* | Das Datum liegt vor der letzten Bewegung dieses Artikels. Wählen Sie ein späteres. |
| *Wählen Sie ein Unternehmen und geben Sie eine eindeutige Lagerreferenz ein.* | Sie haben diese **Referenz** schon verwendet, oder das Feld ist leer. |
| Kein Lieferant oder Kunde steht zur Auswahl | [Legen Sie zuerst einen an](customers-suppliers.md). |
