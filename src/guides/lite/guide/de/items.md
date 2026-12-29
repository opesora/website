# Leistungen und Produkte verwalten

Ein Katalog spart Tipparbeit. Sie geben eine Leistung oder ein Produkt einmal ein, mit Einheit, Preis und Steuer. Im Angebot wählen Sie es nur noch aus.

Studio Atlas mit Beispieldaten hat schon drei Leistungen: Beratung, Einrichtung und Support.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Eine Leistung anlegen

Das Beispiel ist ein Team-Workshop für 600 € am Tag.

1. Öffnen Sie **Verzeichnis → Leistungen** und klicken Sie auf **Neu**.
2. Geben Sie einen **Code** ein, zum Beispiel `WORKSHOP`. Sie können ihn später nicht ändern.
3. Füllen Sie das Feld **Name** aus, zum Beispiel `Team workshop`. Dieser Text steht auf Angeboten und Rechnungen.
4. Geben Sie die **Einheit** als Code ein. Für einen Tag ist das `DAY`. Die Tabelle unten zeigt die üblichen Codes.
5. Geben Sie den **Preis** ohne Steuer ein, zum Beispiel `600`.
6. Wählen Sie einen **Standard-Steuerschlüssel**, zum Beispiel den für den deutschen Regelsteuersatz. Wenn Sie keine Steuerschlüssel verwenden, geben Sie stattdessen den **Standardsteuersatz %** ein.
7. Klicken Sie auf **Speichern**.

![Das Formular einer Leistung mit Code, Name, Einheit und Preis](images/item-form.png)

*Wählen Sie die Steuer bei allem, wofür nicht der Regelsteuersatz gilt.* Wenn Sie das Feld leer lassen, bekommt eine neue Position den Regelsteuersatz, so wie bei den drei Leistungen der Beispieldaten. Lesen Sie dazu, [wie die App die Steuer wählt](tax-codes.md#wie-die-app-die-steuer-wählt).

| Einheit | Code |
| --- | --- |
| Stunde | `HUR` |
| Tag | `DAY` |
| Monat | `MON` |
| Festpreis für die ganze Arbeit | `LS` |
| Stück | `H87` |
| Kilogramm | `KGM` |

Die App verwendet diese Codes, weil E-Rechnungen sie brauchen. Wenn Sie ein anderes Wort eingeben, zeigt die App die Codes, die sie annimmt.

## Ein Produkt anlegen

Gehen Sie genauso vor und wählen Sie den **Artikeltyp**:

- **Dienstleistung**: Arbeit, die Sie leisten.
- **Artikel ohne Lager**: Waren, die Sie für einen Auftrag kaufen und nicht aufbewahren.
- **Lagerartikel**: Waren, die Sie auf Lager haben.

Der Typ zählt nichts. Wenn Sie wissen möchten, wie viele Stück Sie haben, [legen Sie zusätzlich einen Lagerartikel an](stock.md#einen-lagerartikel-anlegen).

**Einkaufspreis je Einheit** ist das, was der Artikel Sie kostet. Er wird nicht gedruckt. Die App zeigt Ihnen damit in einem Angebot die Marge, also den Teil des Preises, der Ihnen nach diesen Kosten bleibt.

## Einem Kunden einen Sonderpreis geben

Lindenhof Bakery zahlt für den Workshop 550 € statt 600 €.

1. Klicken Sie in der Zeile der Leistung auf **Bearbeiten**.
2. Klicken Sie auf **Kundenpreis hinzufügen**.
3. Wählen Sie den Kunden und geben Sie den Preis ein.
4. Klicken Sie auf **Speichern**.

Die App nimmt diesen Preis, wenn Sie die Leistung in ein Dokument für diesen Kunden aufnehmen. Alle anderen bekommen den normalen Preis.

## Einen Preis ändern

Klicken Sie in der Zeile der Leistung auf **Bearbeiten**, ändern Sie den Preis und klicken Sie auf **Speichern**. Vorhandene Angebote und Rechnungen behalten den alten Preis. Wenn Sie einen Entwurf mit dieser Leistung bearbeiten, fragt die App, ob Sie den alten Preis behalten oder den neuen nehmen möchten.

## Artikel in Kategorien ordnen

1. Öffnen Sie **Verzeichnis → Leistungen** und dann über der Liste **Kategorien**.
2. Klicken Sie auf **Kategorie hinzufügen**, geben Sie einen Code und einen Namen ein und klicken Sie auf **Kategorien speichern**.
3. Klicken Sie in der Zeile einer Leistung auf **Bearbeiten** und wählen Sie die **Kategorie**.

Sie können eine Kategorie nur entfernen, wenn kein Artikel sie verwendet.

## Etwas nicht mehr verkaufen

Klicken Sie in der Zeile der Leistung auf **Bearbeiten**, setzen Sie das Häkchen bei **Archiviert: in neuen Positionen ausblenden** und klicken Sie auf **Speichern**. Die Leistung erscheint bei neuen Positionen nicht mehr zur Auswahl. Alte Dokumente ändern sich nicht.

## Eine Preisliste importieren

Das geht wie [der Import von Kunden](customers-suppliers.md#eine-liste-importieren): Klicken Sie in der Liste der Leistungen auf **Importieren**, speichern Sie die Beispieldatei, füllen Sie sie aus und klicken Sie erst auf **Vorschau** und dann auf **Übernehmen**.

## Nächster Schritt

[Richten Sie Ihre Dokumente](document-setup.md) mit Anschrift und Logo ein, oder gehen Sie gleich zu [Ihrem ersten Angebot](quotes.md).
