# Unterlagen für eine Betriebsprüfung aufbewahren

Bei einer Betriebsprüfung kann das Finanzamt die Daten Ihrer Bücher verlangen und eine Beschreibung, wie Sie arbeiten. Die App hat dafür vier Werkzeuge. Sie helfen Ihnen bei der Vorbereitung. Sie machen Ihre Unterlagen nicht richtig, und keine Stelle hat sie bescheinigt. Ob Ihre Unterlagen richtig sind, können nur Ihre Steuerberatung oder die Betriebsprüfung beurteilen.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

Alle vier Werkzeuge finden Sie unter **Finanzen → Buchhaltungsübergabe**, hinter den Schaltflächen oben. Der Inhaber und die Buchhaltung können sie verwenden.

| Schaltfläche | Was Sie bekommen |
| --- | --- |
| **Export für die Betriebsprüfung** | Eine ZIP-Datei mit Ihren Büchern als Tabellen |
| **Verfahrensdokumentation** | Ein Dokument, das beschreibt, wie Sie Ihre Unterlagen führen |
| **Aufbewahrung** | Eine Liste, wie lange jedes Jahr aufzubewahren ist |
| **Integritätsprüfung** | Eine Prüfung, ob gespeicherte Aufzeichnungen verändert wurden |

## Den Prüfungsexport speichern

Im deutschen Recht heißt diese Übergabe von Daten Datenüberlassung. Die Betriebsprüfung liest sie mit eigener Software, oft mit IDEA. Dieser Export wurde noch nie in IDEA geladen.

1. Klicken Sie auf **Export für die Betriebsprüfung**.
2. Setzen Sie Häkchen bei den gewünschten Jahren unter **Geschäftsjahre**.
3. Klicken Sie auf **Export prüfen**. Die App erstellt den Export, liest ihn noch einmal und vergleicht ihn mit den Büchern.
4. Lesen Sie die 14 Prüfungen. Bei jeder sollte **Stimmt überein** stehen.
5. Klicken Sie auf **Prüfungsexport speichern**.

![Die 14 Prüfungen des Exports mit ihrem Ergebnis](images/tax-audit-export.png)

Bei drei Prüfungen kann **Abweichungen** stehen, und Sie können trotzdem speichern: offene Posten, Steuerzeilen und Verweise. Suchen Sie den Grund, bevor Sie etwas übergeben. Schlägt eine andere Prüfung fehl, speichert die App den Export nicht. [Melden Sie das Problem](problem-reports.md).

Die ZIP-Datei ist nicht verschlüsselt. Sie enthält Namen, Beträge und Belege. Vereinbaren Sie mit Ihrer Steuerberatung und der Betriebsprüfung, was Sie übergeben und wie.

### Was der Export enthält

Für Ihre Steuerberatung. Der Name ist `Datenueberlassung-2026.zip`.

| Datei | Inhalt |
| --- | --- |
| `index.xml`, `gdpdu-01-09-2004.dtd` | Beschreibung aller Tabellen und Spalten |
| `Konten.csv` | Konten mit Anfangsbestand, Bewegungen und Schlussbestand für jedes Jahr |
| `Journal.csv` | Jede Zeile jeder Buchung mit Belegdatum, Zeitpunkt der Erfassung, Nummer, Konto, Betrag, Steuerschlüssel und Benutzer |
| `Geschaeftspartner.csv` | Kunden und Lieferanten |
| `OffenePosten.csv` | Unbezahlte Posten am Ende jedes Jahres |
| `Belege.csv`, `Belegpositionen.csv` | Rechnungen, Eingangsrechnungen und Gutschriften mit ihren Positionen |
| `Steuerzeilen.csv`, `Steuerschluessel.csv` | Steuer je Beleg und die Steuerschlüssel |
| `Geldbewegungen.csv`, `Kontoauszuege.csv`, `Kassenzaehlungen.csv` | Geldbewegungen, Zeilen der Kontoauszüge und Kassenzählungen |
| `Festschreibungen.csv` | Abgeschlossene Zeiträume |
| `Stammdatenaenderungen.csv` | Änderungen an Einstellungen, Kunden und Artikeln, mit altem und neuem Wert |
| `Originale.csv` und die darin genannten Dateien | Gespeicherte Rechnungen, E-Rechnungen und Lieferantenbelege |
| `manifest.json`, `hinweise.txt` | Prüfsummen aller Dateien und Hinweise auf Deutsch für die Person, die sie liest. `test_book` sagt, dass das Buch nur Testbelege enthält. `index.xml` sagt dasselbe auf Deutsch. |

- *Format:* CSV in UTF-8 mit Semikolons, Texte in Anführungszeichen, Dezimalkommas, Daten in der Form `28.12.2026`. Die erste Zeile enthält die Überschriften auf Deutsch. Soll ist positiv, Haben ist negativ.
- *Zeit:* Das Geschäftsjahr ist das Kalenderjahr. Der Zeitpunkt der Erfassung steht in UTC, also ein oder zwei Stunden hinter der deutschen Zeit.
- *Kontonummern:* Ohne [Kontenrahmen](chart.md) stehen in den Tabellen interne Namen wie `bank` statt Nummern.
- *Nicht enthalten:* Entwürfe, Angebote, Aufträge, Personaldaten, Einzelheiten der Lohnabrechnung und alles, was nicht in der App steht.
- Ein Semikolon, ein Anführungszeichen oder ein Steuerzeichen in einem Text wird ersetzt. `manifest.json` führt jede Stelle auf.

*Mit den Büchern vergleichen:* Die Schlussbestände in `Konten.csv` müssen dieselben sein wie unter **Finanzen → Berichte → Summen und Salden** am Ende des Jahres.

## Die Verfahrensdokumentation schreiben

Die Verfahrensdokumentation beschreibt, wie Belege ankommen, wer sie erfasst und wie die Daten geschützt sind. Die App füllt aus, was sie weiß: Benutzer, Sicherungen, abgeschlossene Zeiträume, Nummernkreise, Steuerschlüssel und Versionen der App. Den Rest schreiben Sie.

1. Klicken Sie auf **Verfahrensdokumentation**.
2. Beantworten Sie die Fragen unter **Teile, die Sie ergänzen**. Schreiben Sie, was Sie wirklich tun.
3. Klicken Sie auf **Dokument aktualisieren** und lesen Sie das Ergebnis.
4. Klicken Sie auf **Speichern als Version**. Auf der Schaltfläche steht auch die Nummer.
5. Speichern Sie das Dokument neben der Version als PDF oder Word-Datei, auf Deutsch oder Englisch.

Ein Teil ohne Antwort bleibt im Dokument als offen gekennzeichnet. Eine gespeicherte Version können Sie nicht ändern. Wenn sich Ihre Arbeitsweise ändert, speichern Sie eine neue.

*Was die Datei enthält:* `Verfahrensdokumentation-1.pdf` auf Deutsch oder `Procedure-documentation-1.pdf` auf Englisch, mit der Nummer der Version. Sie hat sechs Teile: allgemeine Beschreibung, Anwenderdokumentation, technisches System, Betrieb, interne Kontrollen und Versionen. Es gibt eine Zeile für Ihre Unterschrift.

Lesen Sie das Dokument, bevor Sie es weitergeben. Es zeigt den Ordner der Daten auf Ihrem Computer, und darin kann Ihr Windows-Benutzername stehen.

*Mit Ihrem Unternehmen vergleichen:* Die Tabellen stammen aus den Daten, aber Ihre Antworten kann die App nicht prüfen. Fragen Sie Ihre Steuerberatung, ob der Text zu Ihrem Unternehmen passt.

## Sehen, wie lange Sie Unterlagen aufbewahren

1. Klicken Sie auf **Aufbewahrung**.
2. Lesen Sie die Tabelle. Sie zeigt für jedes **Jahr** die Angaben **Bücher bis**, **Belege bis** und **Briefe bis**.

Die App zählt ab dem Ende des Jahres der letzten Eintragung: 10 Jahre für Bücher, 8 Jahre für Buchungsbelege und Rechnungen, 6 Jahre für Geschäftsbriefe. Diese Zahlen stehen auf dem Bildschirm, und keine Steuerberatung hat sie geprüft. Die Frist kann länger dauern, zum Beispiel während einer Betriebsprüfung. Das kann die App nicht wissen. Steht als Status **Frist abgelaufen, Steuerberatung fragen**, löschen Sie nichts, bevor Sie gefragt haben.

Die Seite zeigt auch **Älteste Aufzeichnung** und **Letzte geprüfte Sicherung**. Eine Liste von Jahren bewahrt Ihre Daten nicht auf. [Speichern Sie Sicherungen](backup-restore.md) und bewahren Sie sie an einem anderen Ort auf.

### Wenn Sie ein Unternehmen löschen

Wenn Sie ein Unternehmen löschen, dessen Unterlagen noch aufzubewahren sind, zeigt die App die Jahre und fragt nach einem Grund. Der Name des Unternehmens, der Grund und der Zeitpunkt bleiben in der Liste **Gelöschte Unternehmen** auf diesem Computer. Die Bücher selbst sind weg. Speichern Sie vorher eine Sicherung.

## Prüfen, dass nichts verändert wurde

1. Klicken Sie auf **Integritätsprüfung**.
2. Klicken Sie auf **Prüfung starten**. Die App liest alle Buchungen, gespeicherten Belege und abgeschlossenen Zeiträume noch einmal. Sie ändert nichts.
3. Lesen Sie das Ergebnis: **Keine Veränderung gefunden** oder **Die Aufzeichnungen stimmen nicht überein**.
4. Klicken Sie auf **Bericht auf Deutsch speichern** oder **Bericht auf Englisch speichern**.
5. Drucken Sie den Bericht und unterschreiben Sie ihn.

*Was die Datei enthält:* `Integritaetspruefung-2026-12-28.pdf` auf Deutsch oder `Integrity-check-2026-12-28.pdf` auf Englisch, mit dem Tag der Prüfung. Sie führt jede Prüfung mit ihrem Ergebnis auf, die Zahl der Buchungen und die *letzte Prüfsumme*. Das ist eine lange Zahl, die für das ganze Journal in diesem Moment steht.

*Mit einem früheren Bericht vergleichen:* Bewahren Sie die letzte Prüfsumme jedes Berichts außerhalb dieses Computers auf. Hätte jemand alle Daten durch andere ersetzt, könnte die Prüfung allein das nicht erkennen. Eine Prüfsumme, die Sie an anderer Stelle aufbewahrt haben, kann helfen, es zu zeigen.

Stimmen die Aufzeichnungen nicht überein, arbeiten Sie in diesem Unternehmen nicht weiter. Löschen Sie nichts. Lesen Sie [Sichern und wiederherstellen](backup-restore.md) und [melden Sie das Problem](problem-reports.md).

Die Prüfung sagt nicht, ob Ihre Buchungen richtig oder vollständig sind.

## Die Dateien Ihrer Steuerberatung übergeben

Sagen Sie, dass alle Dateien ungeprüfte Entwürfe aus einer Pilotversion mit Testdaten sind. Bitten Sie die Steuerberatung zu prüfen:

- ob sich der Export in IDEA lesen lässt und ob die Tabellen genügen
- ob Angebote, Aufträge oder Lohnunterlagen hinzugefügt werden müssen
- ob die Verfahrensdokumentation zu Ihrem Unternehmen passt
- die Aufbewahrungsfristen und wo Sicherungen liegen dürfen

## Bekannte Grenzen

- Die Betriebsprüfung kann sich nicht in der App anmelden, um die Bücher anzusehen.
- Die App hat keine Kasse mit Sicherheitseinrichtung, kein Archiv für E-Mails und kein Protokoll über gescanntes Papier.
- Es gibt keine elektronische Signatur und keinen Zeitstempel von außen.
- Ohne Team steht bei jeder Buchung der Benutzer `owner`. Die App kann nicht beweisen, wer am Computer saß.
- Die App kann niemanden daran hindern, ihren Ordner in Windows zu löschen.
