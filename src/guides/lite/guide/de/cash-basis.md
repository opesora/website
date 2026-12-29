# Die Einnahmenüberschussrechnung (EÜR) vorbereiten

Die Einnahmenüberschussrechnung (EÜR) berechnet den Gewinn eines Jahres aus dem Geld, das Sie eingenommen, und dem Geld, das Sie ausgegeben haben. Viele Einzelunternehmen und Freiberufler in Deutschland verwenden sie statt einer Bilanz. Eine unbezahlte Rechnung zählt noch nicht. Fragen Sie Ihre Steuerberatung, ob Sie die EÜR verwenden dürfen.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Die EÜR wählen

Erledigen Sie das, bevor Sie etwas buchen. Das kann nur der Inhaber.

1. Öffnen Sie **Einstellungen → Firmendesign**. Geben Sie unter **Rechtsform** die eines Einzelunternehmens oder freien Berufs ein, zum Beispiel `Freiberuflerin`. Klicken Sie auf **Speichern**.
2. Öffnen Sie **Einstellungen → Kontenrahmen** und gehen Sie zu **Gewinnermittlung**.
3. Klicken Sie auf **Gewinnermittlung ändern** und prüfen Sie das Jahr.
4. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

Die Gewinnermittlung gilt ab dem 1. Januar. Für ein Jahr, in dem schon etwas gebucht ist, können Sie sie nicht ändern. In den Berichten steht dann **EÜR** statt Bilanz und Gewinn- und Verlustrechnung.

## Privates Geld und Umsatzsteuerzahlungen erfassen

Zahlungen zu Rechnungen zählen von selbst. Zwei Arten von Zahlungen brauchen einen eigenen Eintrag:

1. Öffnen Sie **Finanzen → Geldkonten** und klicken Sie auf **Privat- oder Finanzamtszahlung**.
2. Wählen Sie den **Zweck**: **Privatentnahme**, **Privateinlage**, **Umsatzsteuer an das Finanzamt gezahlt** oder **Umsatzsteuer vom Finanzamt erstattet**.
3. Geben Sie den Betrag, das Datum und eine Referenz ein.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

## Die EÜR prüfen

1. Öffnen Sie **Finanzen → Berichte → EÜR** und wählen Sie das **Jahr**.
2. Gibt es einen Teil **Noch keiner Zeile zugeordnet**, wählen Sie für jeden Betrag eine Zeile. Bis dahin fehlen diese Beträge im Gewinn. Reisekosten und Eröffnungsposten beginnen immer hier.
3. Klicken Sie auf den Namen einer Zeile, um die Zahlungen dahinter zu sehen.
4. Sehen Sie sich **Zahlungen um den Jahreswechsel** an. Der Bildschirm erklärt die Zehn-Tage-Regel. Setzen Sie nur dann ein Häkchen bei einer Zahlung, wenn Ihre Steuerberatung zustimmt.
5. Meldet die App, dass eine Abschreibung fehlt, buchen Sie sie in der [Liste der Anlagegüter](fixed-assets.md).
6. Klicken Sie auf **Betrag von Hand eintragen** für etwas, das nicht in den Büchern steht, zum Beispiel ein Arbeitszimmer. Schreiben Sie dazu, woher der Betrag kommt.

![EÜR mit Einnahmen, vereinnahmter Umsatzsteuer, einer von Hand eingetragenen Abschreibung, gezahlter Umsatzsteuer, Gewinn und einer Privatentnahme](images/cash-basis.png)

In diesem Beispiel hat ein Kunde 595,00 € von einer Rechnung über 1.190,00 € bezahlt. In der EÜR zählen 500,00 € als Einnahme und 95,00 € als Umsatzsteuer. Der Rest zählt, wenn er bezahlt wird. Die Privatentnahme ändert den Gewinn nicht.

Unter **Kategorien und Zeilen** können Sie die Zeile für eine ganze Gruppe von Kosten ändern.

## Die EÜR speichern

Klicken Sie oben auf die Schaltfläche CSV, XLSX oder PDF. Eine Datei für ELSTER gibt es nicht. Auf dem Bildschirm steht, dass Sie oder Ihre Steuerberatung die Werte in ELSTER eintragen.

Die Dateien haben den Namen `Opesora`. Benennen Sie sie mit dem Unternehmen und dem Jahr um. Im PDF steht der Hinweis **Ungeprüfter Entwurf. Nicht zur Einreichung oder Offenlegung.** In der CSV-Datei fehlt er. Sagen Sie es deshalb Ihrer Steuerberatung.

## Was die Dateien enthalten

Für Ihre Steuerberatung. Die Zeilen folgen dem amtlichen Vordruck (Anlage EÜR) für 2026. Bei einem anderen Jahr nennt der Bildschirm den Vordruck, den er verwendet.

Das PDF enthält die Zeilen mit Kennzahl und Betrag, ohne die Zahlungen dahinter. Die CSV- und die XLSX-Datei haben für jede Zeile des Vordrucks eine Zeile, danach für jede Zahlung eine:

| Spalte | Inhalt |
| --- | --- |
| `form_year` | Jahr des Vordrucks. Bei Zahlungen leer. |
| `line`, `code` | Zeile und Kennzahl des Vordrucks |
| `name` | Name der Zeile oder Kategorie der Zahlung |
| `date`, `posting` | Tag und Nummer der Zahlung |
| `document`, `reference` | Interne Nummer und Referenz des Belegs |
| `EUR` | Betrag |
| `manual_EUR`, `note` | Von Hand eingetragener Betrag und woher er kommt |

Die häufigsten Zeilen:

| Zeile | Inhalt |
| --- | --- |
| 12, 15, 16 | Einnahmen als Kleinunternehmer, Einnahmen mit Umsatzsteuer, Einnahmen ohne Umsatzsteuer |
| 17, 18 | Von Kunden erhaltene Umsatzsteuer, vom Finanzamt erstattete Umsatzsteuer |
| 19, 39 | Verkauf von Anlagegütern, deren Restbuchwert |
| 29, 31, 40, 42, 51, 52, 61 | Waren, Personal, Miete, Nebenkosten, Software, Büro, übrige Kosten |
| 32 bis 38 | Abschreibungen, geringwertige Wirtschaftsgüter und Sammelposten |
| 58, 59 | An Lieferanten gezahlte Vorsteuer, an das Finanzamt gezahlte Umsatzsteuer |
| 107, 108 | Privatentnahmen und Privateinlagen |

- *Enthalten:* Zahlungen mit einem Datum im Jahr. Eine Teilzahlung wird auf Nettobetrag und Umsatzsteuer aufgeteilt.
- *Nicht enthalten:* unbezahlte Rechnungen, Lagerbestand, Buchungen ohne Zahlung, die ersten Zeilen des Vordrucks mit Ihren persönlichen Angaben und die Zeilen 94 bis 106. Weggelassene Buchungen führt der Bildschirm unter **Buchungen, die nicht zählen** auf.
- *Nicht berechnet:* Arbeitszimmer, private Nutzung eines Autos, der abziehbare Teil von Geschenken und Bewirtung und besondere Steuervergünstigungen für Investitionen.

## Die EÜR mit den Büchern vergleichen

1. Nehmen Sie den Stand von Bank und Kasse am Ende des Jahres und ziehen Sie den Stand am Anfang ab.
2. Nehmen Sie den Gewinn aus der EÜR. Addieren Sie Abschreibungen und den Buchwert verkaufter Anlagegüter. Ziehen Sie den Preis der Anlagegüter ab, die Sie bezahlt haben, und die Privatentnahmen. Addieren Sie die Privateinlagen.
3. Beide Beträge sollten gleich sein, wenn alle Beträge eine Zeile haben und nichts von Hand eingetragen wurde.

Weichen sie voneinander ab, sehen Sie sich diese Punkte an: Kartenzahlungen, die noch nicht auf Ihrer Bank angekommen sind, **Noch keiner Zeile zugeordnet**, **Buchungen, die nicht zählen**, **Zahlungen um den Jahreswechsel** und von Hand eingetragene Beträge. Umbuchungen zwischen Ihren eigenen Geldkonten spielen keine Rolle.

## Die EÜR Ihrer Steuerberatung übergeben

Geben Sie das PDF und die Tabelle weiter. Sagen Sie, dass es ein ungeprüfter Entwurf ist. Bitten Sie die Steuerberatung zu prüfen:

- ob Sie diese Gewinnermittlung verwenden dürfen
- die Zeile für jede Kategorie, vor allem für Reisen, Mahngebühren und Verkäufe in andere EU-Länder
- Zahlungen um den Jahreswechsel
- Abschreibungen und jeden von Hand eingetragenen Betrag
- falls Sie vorher eine Bilanz hatten: die Korrekturen für den Wechsel

## Bekannte Grenzen

- Nur Kalenderjahre. Keine Personengesellschaften und keine landwirtschaftlichen Betriebe.
- Die App prüft nicht, ob Sie die EÜR nach dem Gesetz verwenden dürfen.
- Rechnungen aus der Eröffnung sind nicht in Nettobetrag und Umsatzsteuer aufgeteilt. Korrigieren Sie die Umsatzsteuer von Hand.
- Kartenzahlungen zählen an dem Tag, an dem der Kunde zahlt, nicht an dem Tag, an dem das Geld auf Ihrer Bank ankommt.
- Gewinne und Verluste auf Geldkonten in Fremdwährung werden aufgeführt, aber nicht gezählt.
- Es gibt keine zusätzlichen Vordrucke für Anlagegüter (Anlage AVEÜR) oder für Zinsen.
