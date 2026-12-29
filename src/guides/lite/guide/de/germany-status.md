# Sehen, was für Deutschland freigegeben ist

Für den echten Einsatz in Deutschland ist nichts freigegeben. Die App hat viele deutsche Funktionen, aber alle sind Entwürfe für Testdaten. Dieses Kapitel zeigt, wo die App das sagt und was Sie weiterhin außerhalb der App erledigen müssen.

Keine Steuerberatung hat diese Funktionen geprüft. Die App sendet nichts an eine Behörde.

## Die Freigabeprüfung lesen

Öffnen Sie **Einstellungen → Länderfreigabe**.

![Länderfreigabe mit dem aktiven Unternehmen, den fehlenden Unternehmensangaben und vier Bereichen, die alle gesperrt sind](images/germany-status.png)

Im oberen Teil geht es um Ihr Unternehmen:

- **Aktives Unternehmen** nennt das geöffnete Unternehmen. **Testbuch · Keine echte Abrechnung** bedeutet, dass jede Rechnung eine `TEST-`Nummer bekommt.
- **Rechnungsnummern und Pflichtangaben** bereitet [Test-E-Rechnungen](e-invoices.md) vor. **Noch offen** führt die Unternehmensangaben auf, die eine deutsche Rechnung in der App braucht. Eine vollständige Liste gibt nichts frei.

Der untere Teil ist die Freigabeprüfung. **Nur Referenzprofil · Für dieses Unternehmen nicht aktiviert** bedeutet: Das ist der erste Fall, den die Hersteller prüfen lassen möchten. Er ist für jedes Unternehmen gleich, egal was Sie eingeben. Er betrifft nur einen engen Fall: eine GmbH, die im angezeigten Zeitraum Dienstleistungen an andere Unternehmen in Deutschland verkauft, in Euro.

| Bereich | Auf dem Bildschirm | Was das für Sie bedeutet |
| --- | --- | --- |
| **Rechnungsstellung** | **Gesperrt** | Sie können keine echte Rechnung ausstellen. |
| **Gesetzliche Buchführung** | **Gesperrt** | Die Bücher in der App ersetzen nicht die Bücher, die das Gesetz verlangt. |
| **Steuererklärungen** | **Gesperrt** | Die App kann keine Meldung oder Erklärung abgeben. |
| **Lohnabrechnung** | **Gesperrt** | Die App berechnet keine Löhne. Sie sammelt nur [Daten für die Lohnabrechnung](people.md). |

Die Zeile unter jedem Bereich sagt, was noch zu prüfen ist. Keine Einstellung, kein Land, keine Sprache und kein Datum öffnet einen Bereich. Wenn Sie Nummernkreise speichern, erscheint die Schaltfläche **Mit echten Rechnungen beginnen**, aber Sie können nicht darauf klicken.

## Wissen, was die Entwürfe können

Das alles können Sie mit Testdaten ausprobieren:

| Funktion | Was Sie bekommen | Kapitel |
| --- | --- | --- |
| Deutsche Steuerschlüssel und Kontenrahmen | Testbücher mit SKR03 oder SKR04 | [Steuerschlüssel](tax-codes.md), [Kontenrahmen](chart.md) |
| Umsatzsteuer-Voranmeldung | Werte auf dem Bildschirm | [Die Werte lesen](vat-return.md) |
| Zusammenfassende Meldung | Eine Importdatei | [Die Meldung vorbereiten](eu-sales-list.md) |
| One-Stop-Shop | Eine Importdatei | [Die OSS-Meldung vorbereiten](one-stop-shop.md) |
| DATEV | Ein Buchungsstapel für Ihre Steuerberatung | [Die Datei exportieren](datev.md) |
| E-Rechnungen | Dateien im Format XRechnung und ZUGFeRD mit einer `TEST-`Nummer | [E-Rechnungen lesen und schreiben](e-invoices.md) |
| E-Bilanz | Eine XBRL-Datei für eine GmbH oder UG | [Die Datei vorbereiten](e-bilanz.md) |
| Einnahmenüberschussrechnung (EÜR) | Werte nach Zeilen des Vordrucks | [Die EÜR vorbereiten](cash-basis.md) |
| Unterlagen für eine Betriebsprüfung | Ein Export, eine Verfahrensdokumentation und zwei Prüfungen | [Unterlagen aufbewahren](audit-records.md) |
| Anlagen, Abgrenzungen und Jahresende | Testbuchungen für den Jahresabschluss | [Anlagegüter](fixed-assets.md), [Abgrenzungen](accruals.md), [Jahresende](year-end.md) |

Auf vielen dieser Bildschirme und Dateien steht **Ungeprüfter Entwurf. Nicht zur Einreichung oder Offenlegung.** oder `ENTWURF` im Dateinamen. Eine Datei kann vollständig aussehen und trotzdem falsch sein.

Keine Datei wurde in DATEV oder ELSTER, mit ERiC (der Prüfsoftware der Finanzverwaltung) oder in IDEA (der Prüfsoftware der Betriebsprüfung) getestet.

## Ihr bisheriges Programm und Ihre Steuerberatung weiter nutzen

Nutzen Sie beides für alles, was zählt:

- Rechnungen an Kunden und deren Versand
- Ihre Bücher, den Jahresabschluss und die Unterlagen, die Sie aufbewahren müssen
- Umsatzsteuer-Voranmeldungen, Zusammenfassende Meldungen, OSS-Meldungen und alle anderen Erklärungen
- Löhne, Lohnsteuer und Sozialversicherung
- das Original jeder Lieferantenrechnung, die Sie bekommen

Geben Sie keine echten Daten ein, um die Ergebnisse zu vergleichen. Wenn Sie vergleichen möchten, übertragen Sie einige Fälle mit erfundenen Namen und Beträgen.

## Einen Entwurf Ihrer Steuerberatung zeigen

Eine Steuerberatung kann helfen, Fehler zu finden. Wenn Sie eine Zahl oder eine Datei übergeben, sagen Sie:

1. Sie stammt aus einer Pilotversion und enthält Testdaten.
2. Niemand hat die Funktion geprüft, mit der sie erstellt wurde.
3. Sie darf nicht an eine Behörde gesendet und nicht in echte Bücher importiert werden.

Bitten Sie die Steuerberatung, eine Datei nur in einem Testmandanten auszuprobieren. Jedes Kapitel in diesem Teil sagt, was die Datei enthält und was zu prüfen ist.
