# Sehen, was für Deutschland geprüft ist

Niemand hat die deutschen Funktionen der App geprüft. Sie können alle verwenden, auch mit eigenen Daten, aber sie sind Entwürfe und können falsch sein. Dieses Kapitel zeigt, wo die App das sagt und was Sie außerhalb der App erledigen müssen.

Keine Steuerberatung hat diese Funktionen geprüft. Die App sendet nichts an eine Behörde.

## Den Stand der Prüfung lesen

Öffnen Sie **Einstellungen → Länderstand**.

![Länderstand mit dem aktiven Unternehmen, den fehlenden Unternehmensangaben und vier Bereichen, die niemand geprüft hat](images/germany-status.png)

Im oberen Teil geht es um Ihr Unternehmen:

- **Aktives Unternehmen** nennt das geöffnete Unternehmen. **Testbuch · Nummern mit TEST** bedeutet, dass jede Rechnung eine `TEST-`Nummer bekommt. Bei Ihrem eigenen Unternehmen steht dort **Nicht steuerlich geprüft**.
- **Rechnungsnummern und Pflichtangaben** zeigt Ihre nächste Nummer. **Noch offen** führt die Unternehmensangaben auf, die eine deutsche Rechnung in der App braucht. Eine vollständige Liste bedeutet nicht, dass eine Rechnung richtig ist.

Der untere Teil zeigt, was eine Prüfung abdecken müsste. **Nur Referenzprofil · Für dieses Unternehmen nicht aktiviert** bedeutet: Das ist der erste Fall, den die Hersteller prüfen lassen möchten. Er ist für jedes Unternehmen gleich, egal was Sie eingeben. Er betrifft nur einen engen Fall: eine GmbH, die im angezeigten Zeitraum Dienstleistungen an andere Unternehmen in Deutschland verkauft, in Euro.

| Bereich | Auf dem Bildschirm | Was das für Sie bedeutet |
| --- | --- | --- |
| **Rechnungsstellung** | **Nicht geprüft** | Sie können Rechnungen ausstellen. Niemand hat ihre Form oder ihre Steuer geprüft. |
| **Gesetzliche Buchführung** | **Nicht geprüft** | Sie können Bücher führen. Niemand hat geprüft, ob sie dem Gesetz genügen. |
| **Steuererklärungen** | **Nicht geprüft** | Die App kann keine Meldung oder Erklärung abgeben. Das müssen Sie oder Ihre Steuerberatung tun. |
| **Lohnabrechnung** | **Nicht geprüft** | Die App berechnet keine Löhne. Sie sammelt nur [Daten für die Lohnabrechnung](people.md). |

Die Zeile unter jedem Bereich sagt, was noch zu prüfen ist. Sie sperrt nichts. Wenn ein Unternehmen Testnummern und noch keine Buchung hat, können Sie Nummernkreise speichern und auf **Mit echten Rechnungen beginnen** klicken. Das lässt sich nicht rückgängig machen. Ein Unternehmen mit Testbuchungen bleibt ein Testunternehmen. Legen Sie für die echte Arbeit ein neues an.

## Wissen, was die Entwürfe können

Das sind die deutschen Funktionen:

| Funktion | Was Sie bekommen | Kapitel |
| --- | --- | --- |
| Deutsche Steuerschlüssel und Kontenrahmen | Bücher mit SKR03 oder SKR04 | [Steuerschlüssel](tax-codes.md), [Kontenrahmen](chart.md) |
| Umsatzsteuer-Voranmeldung | Werte auf dem Bildschirm | [Die Werte lesen](vat-return.md) |
| Zusammenfassende Meldung | Eine Importdatei | [Die Meldung vorbereiten](eu-sales-list.md) |
| One-Stop-Shop | Eine Importdatei | [Die OSS-Meldung vorbereiten](one-stop-shop.md) |
| DATEV | Ein Buchungsstapel für Ihre Steuerberatung | [Die Datei exportieren](datev.md) |
| E-Rechnungen | Dateien im Format XRechnung und ZUGFeRD | [E-Rechnungen lesen und schreiben](e-invoices.md) |
| E-Bilanz | Eine XBRL-Datei für eine GmbH oder UG | [Die Datei vorbereiten](e-bilanz.md) |
| Einnahmenüberschussrechnung (EÜR) | Werte nach Zeilen des Vordrucks | [Die EÜR vorbereiten](cash-basis.md) |
| Unterlagen für eine Betriebsprüfung | Ein Export, eine Verfahrensdokumentation und zwei Prüfungen | [Unterlagen aufbewahren](audit-records.md) |
| Anlagen, Abgrenzungen und Jahresende | Buchungen für den Jahresabschluss | [Anlagegüter](fixed-assets.md), [Abgrenzungen](accruals.md), [Jahresende](year-end.md) |

Auf vielen dieser Bildschirme und Dateien steht **Ungeprüfter Entwurf. Nicht zur Einreichung oder Offenlegung.** oder `ENTWURF` im Dateinamen. Eine Datei kann vollständig aussehen und trotzdem falsch sein.

Keine Datei wurde in DATEV oder ELSTER, mit ERiC (der Prüfsoftware der Finanzverwaltung) oder in IDEA (der Prüfsoftware der Betriebsprüfung) getestet.

## Den Rest außerhalb der App erledigen

Das macht die App nicht. Darum müssen Sie oder Ihre Steuerberatung sich kümmern:

- Rechnungen an Kunden schicken
- den Jahresabschluss prüfen und unterschreiben
- Umsatzsteuer-Voranmeldungen, Zusammenfassende Meldungen, OSS-Meldungen und alle anderen Erklärungen abgeben
- Löhne, Lohnsteuer und Sozialversicherung
- das Original jeder Lieferantenrechnung aufbewahren, auch außerhalb der App

Wenn Sie schon ein anderes Programm verwenden, nutzen Sie eine Zeit lang beide und vergleichen Sie die Ergebnisse, bevor Sie wechseln.

## Einen Entwurf Ihrer Steuerberatung zeigen

Eine Steuerberatung kann helfen, Fehler zu finden. Wenn Sie eine Zahl oder eine Datei übergeben, sagen Sie:

1. Sie stammt aus einem Programm, das keine Steuerberatung geprüft hat.
2. Niemand hat die Funktion geprüft, mit der sie erstellt wurde.
3. Sie muss geprüft werden, bevor jemand sie an eine Behörde sendet oder in andere Bücher importiert.

Bitten Sie die Steuerberatung, eine Datei zuerst in einem Testmandanten auszuprobieren. Jedes Kapitel in diesem Teil sagt, was die Datei enthält und was zu prüfen ist.
