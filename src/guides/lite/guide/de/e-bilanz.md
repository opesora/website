# Die E-Bilanz-Datei vorbereiten

Die E-Bilanz ist die elektronische Bilanz, die eine Gesellschaft an das Finanzamt sendet. Sie enthält den Jahresabschluss, sortiert nach amtlichen Positionen (der *Taxonomie*). Die App bereitet einen Entwurf der Datei für eine GmbH oder eine UG vor. Ein Einzelunternehmen mit EÜR verwendet stattdessen die [Einnahmenüberschussrechnung](cash-basis.md).

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde. Die Datei wurde noch nie mit ERiC geprüft, der Prüfsoftware der Finanzverwaltung.

## Bevor Sie beginnen

- Die Gesellschaft ist eine GmbH oder eine UG, und ihr Wirtschaftsjahr ist das Kalenderjahr 2026 oder 2027.
- Das Unternehmen hat einen [Kontenrahmen](chart.md).
- Die Bücher enthalten das ganze Wirtschaftsjahr. Die Eröffnungsbestände stehen am ersten Tag des Jahres oder am ersten Tag einer neuen Gesellschaft.
- Die [Abschreibung](fixed-assets.md) ist gebucht, und das [Jahr ist abgeschlossen](year-end.md). Sie können auch vorher eine Datei speichern, aber dann steht darin *vorläufig*.

## Die Unternehmensdaten eingeben

Das kann nur der Inhaber. Nehmen Sie zum Ausprobieren erfundene Daten.

1. Öffnen Sie **Finanzen → Berichte → E-Bilanz** und wählen Sie das **Wirtschaftsjahr**.
2. Klicken Sie auf **Unternehmensdaten erfassen**.
3. Füllen Sie das Formular aus. **Steuernummer, 13-stellig** ist die lange Form, die ELSTER verwendet, nicht die kurze mit Schrägstrichen. Ihre fünfte Ziffer ist 0.
4. Hat die Gesellschaft in diesem Jahr begonnen, füllen Sie **Beginn des ersten Wirtschaftsjahres bei Neugründung** aus.
5. Fragen Sie Ihre Steuerberatung nach dem letzten Kästchen. Es besagt, dass steuerlich keine anderen Werte als in Ihrer Buchführung nötig sind. Ohne diese Bestätigung gibt es keine Datei.
6. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

## Die Positionen prüfen

Jedes Konto gehört zu einer Position. Für die Konten ihrer Kontenrahmen macht die App einen Vorschlag.

1. Lesen Sie **Vor dem Speichern der Datei**. Fehlt dieser Teil, ist nichts offen.
2. Nennt er ein Konto, das Sie selbst angelegt haben, gehen Sie zu **Konten und Positionen**. Wählen Sie die **Position** und klicken Sie auf **Positionen prüfen**, dann auf **Änderung speichern**.
3. Setzen Sie ein Häkchen bei **Nur Positionen mit Wert**, um eine kurze Liste zu bekommen.
4. Lesen Sie die Hinweise oben. Sie nennen Beträge, die nicht sicher sind, zum Beispiel eine fehlende Abschreibung.

![Positionen mit Wert: Forderungen, Kasse, Bank, Kapital und Verbindlichkeiten aus Lieferungen und Leistungen, jeweils mit ihrem Konto](images/e-bilanz.png)

*NIL* bedeutet, dass die Bücher kein Konto für diese Position haben. Das ist nicht dasselbe wie 0,00.

## Die Datei speichern

1. Lassen Sie das Häkchen bei **Kontensalden aufnehmen** stehen. Laut Bildschirm sind sie für Wirtschaftsjahre mit Beginn nach 2024 Pflicht.
2. Klicken Sie auf **XBRL-Datei speichern**.
3. Speichern Sie zum Lesen auch das PDF oder die Tabelle. Die Schaltflächen stehen daneben.

Sie können die Datei auch in das Paket für Ihre Buchhaltung aufnehmen. Wählen Sie dafür, nachdem Sie [das Jahr abgeschlossen](year-end.md) haben, **E-Bilanz-Datei in das Steuerberater-ZIP eines Jahresabschlusses aufnehmen**.

## Was die Datei enthält

Für Ihre Steuerberatung.

- *Name:* `E-Bilanz_ENTWURF_2026.xbrl`. In der zweiten Zeile der Datei steht `UNGEPRUEFTER ENTWURF`.
- *Format:* XBRL mit der Kerntaxonomie 6.10, für beide Jahre. Für 2026 steht auf dem Bildschirm, dass 6.9 die reguläre Version ist und dass das Bundesfinanzministerium auch 6.10 zulässt.

| Teil | Inhalt |
| --- | --- |
| Unternehmen und Bericht (GCD) | Name, Rechtsform, Größenklasse, Steuernummer, Tätigkeit, Adresse, Wirtschaftsjahr, Status |
| Bilanz | Alle Mussfelder, mit einem Betrag oder NIL |
| Gewinn- und Verlustrechnung | Nach Kostenarten (Gesamtkostenverfahren) |
| Betriebsvermögensvergleich | Kapital am Ende und am Anfang, eingezahltes und ausgezahltes Geld |
| Anlagenspiegel | Anschaffungskosten, Zugänge, Abgänge, Abschreibungen und Buchwert aus der [Liste der Anlagegüter](fixed-assets.md) |
| Kontennachweis | Nummer, Name und Saldo jedes Kontos unter seiner Position |

- *Status:* `endgültig`, nachdem das Jahr in der App abgeschlossen ist, vorher `vorläufig`. In jeder Datei steht `erstmalig`, also eine erste Übermittlung.
- *Bilanzierungsstandard:* `Einheitsbilanz`, eine Bilanz für Handelsrecht und Steuerrecht.
- *Nicht enthalten:* die Überleitungsrechnung zu den steuerlichen Werten, die Ergebnisverwendung, Angaben zu den Gesellschaftern, Beträge des Vorjahres, Anhang und Lagebericht.

Die Tabelle als CSV oder XLSX hat die Spalten `position`, `field`, `account`, `name` und `value_EUR`.

## Die Datei mit den Büchern vergleichen

1. Öffnen Sie **Finanzen → Berichte → Bilanz** zum 31. Dezember desselben Jahres. Die Summen beider Seiten müssen dieselben sein wie in der E-Bilanz.
2. Vergleichen Sie den Gewinn oder Verlust mit **Finanzen → Berichte → Gewinn und Verlust**.
3. Wenn Sie Anlagegüter haben, vergleichen Sie den Anlagenspiegel mit [Ihrer Liste der Anlagegüter](fixed-assets.md).

## Die Datei Ihrer Steuerberatung übergeben

Geben Sie die XBRL-Datei zusammen mit dem PDF weiter. Sagen Sie, dass die Datei ein ungeprüfter Entwurf ist und nicht gesendet werden darf. Bitten Sie die Steuerberatung zu prüfen:

- die Position jedes Kontos, vor allem Ihre eigenen Konten und Positionen mit dem Vermerk **Auffangposition**
- ob eine Bilanz steuerlich wirklich genügt
- ob die Taxonomie 6.10 für 2026 richtig ist
- den Anlagenspiegel und jedes NIL darin
- die Datei selbst mit ERiC oder der eigenen Software

## Bekannte Grenzen

- Keine Personengesellschaften und Einzelunternehmen, kein anderes Wirtschaftsjahr als das Kalenderjahr und keine Spezialtaxonomien für bestimmte Branchen.
- Die App verweigert die Datei, wenn Sie Konten verwenden, die das Steuerrecht in einer Steuerbilanz nicht zulässt, zum Beispiel latente Steuern.
- Für ein Jahr, das schon übermittelt wurde, gibt es keine berichtigte E-Bilanz.
- Der Anlagenspiegel bleibt unvollständig, wenn die Liste der Anlagegüter den Betrag in den Büchern nicht erklärt.
