# Eine Datei für den Import vorbereiten

Mit einer Excel-Datei bringen Sie Kunden, Lieferanten, Leistungen und offene Beträge in ein neues Unternehmen.

## Die Startdatei ausfüllen

1. Wählen Sie in der [geführten Einrichtung](create-business.md#schritt-2-wählen-sie-wie-sie-beginnen) **Eine Excel-Datei ausfüllen** und klicken Sie auf **Excel-Vorlage speichern**.
2. Füllen Sie die Tabellenblätter aus, die Sie brauchen. Lassen Sie die Überschriften in der ersten Zeile stehen.
3. Wählen Sie die Datei in der Einrichtung aus. Die App prüft alles und zeigt das Ergebnis, bevor sie etwas anlegt.

| Tabellenblatt | Das müssen Sie ausfüllen | Das können Sie ausfüllen |
| --- | --- | --- |
| Customers (Kunden) | `code`, `name` | Adresse, USt-IdNr., Ansprechperson, Zahlungstage |
| Suppliers (Lieferanten) | `code`, `name` | Dasselbe, dazu `iban` und `bic` |
| Services (Leistungen) | `code`, `name`, `unit`, `price` | Steuersatz, Einkaufspreis, Kategorie, Namen in anderen Sprachen, Strichcode |
| Opening balances (Anfangsbestände) | `account`, `amount` | Bei offenen Rechnungen auch `party`, `reference` und `due` |

## Eintragen, was noch offen ist

Eine Zeile auf dem Blatt Opening balances ist ein Betrag an dem Tag, an dem Sie beginnen:

- `bank` und `cash`: was auf dem Konto und in der Kasse ist.
- `receivable`: eine Rechnung, die ein Kunde noch nicht bezahlt hat. `party` ist die Nummer des Kunden, `reference` Ihre alte Rechnungsnummer, `due` das Fälligkeitsdatum.
- `payable`: eine Lieferantenrechnung, die Sie noch nicht bezahlt haben, mit der Nummer des Lieferanten. Ein einfacher Betrag genügt.
- `equity`: das können Sie weglassen. Die App berechnet die Differenz.

Eine offene Rechnung bringt nur ihren Gesamtbetrag mit. Die App kennt die Umsatzsteuer darin nicht. Prüfen Sie sie, wenn der Kunde zahlt.

## Werte so schreiben, dass die App sie versteht

- *Daten:* Jahr, Monat, Tag, zum Beispiel `2026-12-31`.
- *Nummern:* als Text. Eine Nummer wie `007` behält ihre Nullen.
- *Land und Sprache:* zwei Buchstaben, zum Beispiel `DE` und `de`.
- *Größe:* höchstens 8 MiB und 10.000 Zeilen je Tabellenblatt.

## Später eine Liste ergänzen

Kunden, Lieferanten und Leistungen können Sie auch jederzeit aus einer CSV- oder Excel-Datei übernehmen. Siehe [Eine Liste importieren](customers-suppliers.md#eine-liste-importieren). Für Kontoauszüge gibt es [ein eigenes Kapitel](bank.md). Frühere Rechnungen und Buchungen aus einem anderen Programm lassen sich nicht importieren, nur das, was noch offen ist.
