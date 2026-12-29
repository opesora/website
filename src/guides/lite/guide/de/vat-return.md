# Die Werte für die Umsatzsteuer-Voranmeldung lesen

Die meisten Unternehmen, die Umsatzsteuer berechnen, melden sie während des Jahres dem Finanzamt. Diese Meldung heißt Umsatzsteuer-Voranmeldung (UStVA). Die App rechnet Ihre Testbuchungen nach Zeilen dieses Vordrucks zusammen. Sie füllt den Vordruck nicht aus und sendet ihn nicht ab. Ihre Steuerberatung sagt Ihnen, ob Sie die Voranmeldung abgeben müssen und ob monatlich oder vierteljährlich.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Die Werte anzeigen

Ihre Rechnungen und Eingangsrechnungen brauchen [Steuerschlüssel](tax-codes.md). Damit findet die App die richtige Zeile.

1. Öffnen Sie **Finanzen → Berichte → Meldungen und DATEV**.
2. Klicken Sie auf **Werte zur Voranmeldung**.
3. Wählen Sie unter **Zeitraum** den Eintrag **Monat** oder **Quartal**.
4. Klicken Sie auf **Zurück** oder **Weiter**, bis die Daten stimmen.
5. Klicken Sie unter **Bedeutung** auf einen Text, um die **Belege** dahinter zu sehen. Klicken Sie auf eine Nummer, um den Beleg zu öffnen.

![Werte eines Quartals mit Zeile, Kennzahl, Bemessungsgrundlage und Steuer, darunter die Zahllast](images/vat-return.png)

- **Zeile** und **Kennzahl** sind die Nummern auf dem amtlichen Vordruck. Die Kennzahl bezeichnet dort das Feld für den Betrag.
- **Bemessungsgrundlage (€)** ist der Betrag ohne Steuer in vollen Euro. So verlangt es der Vordruck. Die kleine Zahl darunter ist der genaue Betrag in Ihren Büchern.
- **Zahllast**, Kennzahl 83, ist das, was Sie für diesen Zeitraum schulden würden. Würden Sie Geld zurückbekommen, steht dort **Erstattung**.
- **Saldo laut Buchungen** erscheint, wenn der genaue Betrag in Ihren Büchern abweicht. Hier wird die Steuer aus 1.000 statt aus 1.000,50 berechnet.

## Prüfen, was fehlt

Wenn eine Tabelle **Nicht enthalten** erscheint, sind die Werte nicht vollständig. Klicken Sie auf einen Grund, um die Belege zu sehen.

| Grund | Was Sie tun können |
| --- | --- |
| **Verkäufe ohne Steuer und ohne Steuerschlüssel** | Die App weiß nicht, warum keine Steuer berechnet wurde. Fragen Sie Ihre Steuerberatung, welcher Schlüssel passt. |
| **Einkäufe ohne berechnete selbst geschuldete Steuer** | Der Steuerschlüssel hat keinen Satz für die Steuer, die Sie selbst schulden. Siehe [Steuerschlüssel einrichten](tax-codes.md). |
| **Einfuhren: Einfuhrumsatzsteuer ist nicht erfasst** | Erfassen Sie den Zollbescheid bei der [Eingangsrechnung](bills.md). |
| **Zahlungen auf Eröffnungsposten: enthaltene Steuer unbekannt** | Ihre Steuerberatung muss diese Zahlungen aufteilen. |

## Was die Werte enthalten

Für Ihre Steuerberatung. Die App verwendet die Zeilen der Vordrucke für 2026 und 2027. Bei jedem anderen Jahr zeigt sie eine Warnung.

| Zeile | Kennzahl | Inhalt |
| --- | --- | --- |
| 13, 14, 15 | 81, 86, 87 | Umsätze zu 19 %, 7 % und 0 % |
| 16 | 35 / 36 | Umsätze zu anderen Steuersätzen, Bemessungsgrundlage und Steuer |
| 19, 22, 23 | 41, 43, 48 | Innergemeinschaftliche Lieferungen an Unternehmen, Ausfuhren, steuerfreie Umsätze |
| 25, 26, 28 | 89, 93, 95 / 98 | Innergemeinschaftliche Erwerbe zu 19 %, 7 % und anderen Steuersätzen |
| 30 | 46 / 47 | Von EU-Unternehmen bezogene sonstige Leistungen |
| 32 | 84 / 85 | Andere Einkäufe, bei denen der Käufer die Steuer schuldet (§ 13b UStG) |
| 33, 34, 35 | 42, 60, 21 | Dreiecksgeschäfte, Umsätze, bei denen der Kunde die Steuer schuldet, sonstige Leistungen an EU-Unternehmen |
| 36 | 45 | Übrige nicht steuerbare Umsätze, einschließlich One-Stop-Shop-Umsätzen |
| 38 bis 41 | 66, 61, 62, 67 | Vorsteuer: Rechnungen, innergemeinschaftliche Erwerbe, Einfuhrumsatzsteuer, § 13b UStG |

- *Zeitraum:* Verkäufe und Eingangsrechnungen zählen nach dem Belegdatum. Wird die Umsatzsteuer erst fällig, [wenn Kunden zahlen](tax-codes.md), zählt sie am Tag der Zahlung.
- *Gutschriften* zählen in ihrem eigenen Zeitraum, nicht im Zeitraum der Rechnung.
- *Rundung:* Die Cent einer Bemessungsgrundlage werden abgeschnitten. Die Steuer zu 19 % und 7 % wird aus der abgeschnittenen Bemessungsgrundlage berechnet.
- *Kleinunternehmer (§ 19 UStG):* Ist die Regelung eingeschaltet, fehlen die steuerfreien Umsätze. Es bleibt nur die Steuer, die Sie auf Einkäufe schulden.
- *Nicht enthalten:* die Kennzahlen 39, 44, 49, 50 / 37, 63 bis 65, 69, 73, 74, 76, 77, 80, 91, 94 / 96 und 500. Dazu gehören die Sondervorauszahlung und Berichtigungen der Vorsteuer aus früheren Jahren.

*Dateien:* Die Schaltflächen CSV und XLSX speichern die Werte mit den Belegen dahinter, je Beleg eine Zeile. Die Überschriften sind auf Englisch. In der Spalte `status` steht `draft` (Entwurf). Eine Datei für ELSTER gibt es nicht.

## Die Werte mit den Büchern vergleichen

1. Öffnen Sie **Finanzen → Berichte → Umsatzsteuerübersicht** und wählen Sie denselben Zeitraum.
2. Sehen Sie sich **Abgleich mit dem Hauptbuch** an. Dort sollte stehen: **Der Bericht stimmt mit den Steuerkonten überein.**
3. Vergleichen Sie **Zahllast** dort mit **Saldo laut Buchungen** auf der Seite mit den Werten. Fehlt diese Zeile, vergleichen Sie die beiden Beträge unter **Zahllast**.

Wenn etwas abweicht, sehen Sie zuerst unter **Nicht enthalten** nach. Eine Differenz ist eine Frage für Ihre Steuerberatung. Schreiben Sie keine Umbuchung, nur damit sie verschwindet.

## Die Werte Ihrer Steuerberatung übergeben

Nennen Sie den Zeitraum, die Werte und die Liste der Belege, die nicht enthalten sind. Sagen Sie, dass die Werte ein ungeprüfter Entwurf sind. Bitten Sie die Steuerberatung zu prüfen:

- ob jeder Steuerschlüssel zur richtigen Kennzahl gehört, vor allem Kennzahl 87 für Umsätze zu 0 % und die Kennzahlen 84 und 46 für Steuer, die Sie selbst schulden
- ob Eingangsrechnungen und Gutschriften im richtigen Zeitraum stehen
- ob der Anteil der Vorsteuer, den Sie abziehen, richtig ist

## Bekannte Grenzen

- Die App prüft nicht, ob ein Steuerschlüssel zum Verkauf passt. Ein falscher Schlüssel führt zu einer falschen Zeile.
- Sie weiß nicht, was Sie schon gemeldet haben. Wenn Sie einen Zeitraum später ändern, erstellt sie keine berichtigte Voranmeldung.
- Sie erinnert Sie nicht an einen Abgabetermin.
