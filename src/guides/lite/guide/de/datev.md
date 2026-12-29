# Eine DATEV-Datei für die Steuerberatung exportieren

Viele Steuerberatungen in Deutschland arbeiten mit Programmen von DATEV. Die App kann die Buchungen eines Zeitraums als Buchungsstapel (EXTF-Buchungsstapel) schreiben. Das ist eine Textdatei, die für den Import in ein DATEV-Programm gedacht ist. Sie nützt Ihnen nur, wenn Ihre Steuerberatung danach fragt.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde. Die Datei wurde noch nie in ein DATEV-Programm importiert.

## Die Einstellungen einmal eingeben

Das kann nur der Inhaber. Fragen Sie Ihre Steuerberatung nach der Beraternummer und der Mandantennummer. Die erste steht für die Kanzlei, die zweite für Ihr Unternehmen. Nehmen Sie zum Ausprobieren erfundene Nummern.

1. Öffnen Sie **Einstellungen → Steuerschlüssel** und gehen Sie nach unten zu **DATEV-Export**.
2. Klicken Sie auf **DATEV einrichten**.
3. Geben Sie **Beraternummer**, **Mandantennummer** und **Erster Monat des Wirtschaftsjahres** ein.
4. Wenn die App nach **Länge der Sachkonten** und **Kontenrahmen** fragt, geben Sie ein, was Ihre Steuerberatung sagt. Die App fragt nicht danach, wenn Sie schon einen [Kontenrahmen](chart.md) gewählt haben.
5. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

**Konten anpassen** zeigt die Nummer, die die Datei für jedes Konto, jeden Kunden und jeden Lieferanten verwendet. Sie können eine **Eigene Nummer** eingeben. Mit einem Kontenrahmen ändern Sie die Sachkonten im Kontenrahmen. Der Abschnitt **BU-Schlüssel** enthält die Schlüssel, die DATEV sagen, welche Steuer zu berechnen ist. Ändern Sie sie nur, wenn Ihre Steuerberatung es Ihnen sagt.

## Die Datei speichern

1. Öffnen Sie **Finanzen → Berichte → Meldungen und DATEV**.
2. Klicken Sie auf **DATEV-Buchungsstapel**.
3. Wählen Sie **Monat** oder **Quartal** und die richtigen Daten.
4. Klicken Sie auf **DATEV-Datei speichern**.

Die Tabelle zeigt die Zahl der Zeilen und die Summe. Ist die Schaltfläche grau, haben einige Konten keine DATEV-Nummer. Die App nennt sie. Geben Sie die Nummern unter **Konten anpassen** oder in Ihrem Kontenrahmen ein.

Sie können die Datei auch in das Paket für Ihre Buchhaltung aufnehmen. Wählen Sie dafür, wenn Sie [einen Zeitraum abschließen](month-end.md), **DATEV-Buchungsstapel in das Steuerberater-ZIP aufnehmen**. Das Paket enthält dann auch eine Tabelle aller Konten und Schlüssel, die die Datei verwendet.

## Was die Datei enthält

Für Ihre Steuerberatung.

- *Name:* `EXTF_Buchungsstapel_ENTWURF_2026-10-01_2026-12-31.csv`. Im Kopf der Datei heißt der Stapel `ENTWURF ungeprueft`.
- *Format:* EXTF, Header-Version 700, Kategorie 21, Formatversion 13. Windows-1252, Semikolons, Dezimalkommas. Die erste Zeile enthält Beraternummer, Mandantennummer, Wirtschaftsjahr, Zeitraum und Kontenrahmen. Die zweite Zeile enthält 125 Spaltennamen.
- *Zeitraum:* alle Buchungen mit einem Datum im Zeitraum. Reicht der Zeitraum über ein Wirtschaftsjahr hinaus, gibt es für jedes Jahr eine Datei.

Diese Spalten sind gefüllt. Die anderen bleiben leer.

| Spalte | Inhalt |
| --- | --- |
| Umsatz, Soll/Haben | Betrag und `S` (Soll) oder `H` (Haben) |
| WKZ, Kurs, Basis-Umsatz | Währung. Bei Fremdwährung auch der Kurs und der Betrag in Euro. |
| Konto, Gegenkonto | Konto und Gegenkonto, ohne automatische Steuer |
| BU-Schlüssel | Buchungsschlüssel |
| Belegdatum | Datum des Belegs als Tag und Monat |
| Belegfeld 1 | Ihre Nummer bei Verkäufen, die Referenz des Lieferanten bei Eingangsrechnungen |
| Buchungstext | Text, höchstens 60 Zeichen |
| EU-Land u. UStID | USt-IdNr. des Kunden bei Verkäufen in die EU |
| Festschreibung | `0`, nicht festgeschrieben |

So werden aus Buchungen Zeilen, mit Nummern aus SKR03:

| Buchung | Zeile |
| --- | --- |
| Rechnung oder Gutschrift | Kunde an Erlöskonto, je Steuersatz eine Zeile mit Steuer. Bei 19 % und 7 % nimmt DATEV den Satz aus dem Konto. |
| Lieferantenrechnung | Lieferant an Aufwandskonto, mit Schlüssel 9 (19 %) oder 8 (7 %) |
| Einkauf, bei dem Sie die Steuer schulden | Nettobetrag mit Schlüssel 94, 506, 19 oder 18 |
| Zahlung | Bank oder Kasse gegen Kunde oder Lieferant |
| One-Stop-Shop-Umsatz | Zwei Zeilen: Nettobetrag und ausländische Steuer |
| Eröffnungsbestand | Gegen 9000, offene Posten gegen 9008 und 9009 |

Würde DATEV eine andere Steuer berechnen, als die App gebucht hat, gibt es zwei Zeilen: eine für den Nettobetrag und eine für die Steuer. Kunden beginnen bei 10001, Lieferanten bei 70001. Diese Nummern werden länger, wenn Ihre Konten mehr als vier Stellen haben.

*Nicht enthalten:* Buchungen zum Jahresabschluss, die Bilder und PDFs Ihrer Belege, die Namen und Adressen von Kunden und Lieferanten als Stammdaten und das Leistungsdatum. Ein Zeichen, das Windows-1252 nicht kennt, wird zu `?`.

## Die Datei mit den Büchern vergleichen

1. Vergleichen Sie die Zeilen mit **Finanzen → Bücher → Journal** für denselben Zeitraum. Eine Buchung kann mehrere Zeilen ergeben.
2. Vergleichen Sie die Summe nicht mit Ihren Verkäufen. Sie rechnet alle Zeilen zusammen, auch Zahlungen und Eröffnungsbestände.
3. Fragen Sie Ihre Steuerberatung nach einem Testimport nach den Salden der Bank, der Kunden, der Lieferanten und der Steuerkonten. Vergleichen Sie sie mit **Finanzen → Berichte → Summen und Salden**.

## Die Datei Ihrer Steuerberatung übergeben

Sagen Sie, dass die Datei ein ungeprüfter Entwurf ist und nur in einen Testmandanten gehört. Bitten Sie die Steuerberatung zu prüfen:

- die Kontonummern und Buchungsschlüssel
- die Nummern der Kunden und Lieferanten, denn die Namen stehen nicht in der Datei
- die Buchungen mit zwei Zeilen und die Zeilen mit den Schlüsseln 94, 506, 19 und 18
- die Eröffnungsbestände. Sind sie schon in DATEV, würden sie doppelt zählen.

## Bekannte Grenzen

- Die App merkt sich nicht, welche Datei Sie übergeben haben. Wenn Sie einen Zeitraum zweimal exportieren, kommen dieselben Buchungen noch einmal.
- Die Nummern der Kunden und Lieferanten folgen der Reihenfolge, in der sie zuerst verwendet wurden, außer Sie geben eigene ein.
- Ein Betrag in Fremdwährung steht nur dann in Euro in der Datei, wenn sein Kurs unter 1 liegt oder er drei Nachkommastellen hat.
- Eine Datei enthält höchstens 99.999 Zeilen. Sind es mehr, wählen Sie einen kürzeren Zeitraum.
- Die App kann keine Datei aus DATEV lesen.
