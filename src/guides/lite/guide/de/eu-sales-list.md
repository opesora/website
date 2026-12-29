# Die Zusammenfassende Meldung vorbereiten

Die Zusammenfassende Meldung (ZM) meldet Verkäufe an Unternehmen in anderen EU-Ländern, bei denen der Kunde die Umsatzsteuer schuldet. Jeder Kunde erscheint mit seiner Umsatzsteuer-Identifikationsnummer (USt-IdNr.). Wenn Sie nur in Deutschland oder nur an Privatkunden verkaufen, haben Sie wahrscheinlich nichts zu melden. Fragen Sie Ihre Steuerberatung, ob Sie melden müssen und für welchen Zeitraum.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Bevor Sie beginnen

- Tragen Sie bei jedem dieser Kunden im [Verzeichnis](customers-suppliers.md) ein **Land** und eine **USt-IdNr.** ein.
- Verwenden Sie auf der Rechnung einen [Steuerschlüssel](tax-codes.md) für EU-Geschäfte. Die deutschen Startschlüssel sind `EU` und `EU7` für Waren, `EUDL` für Dienstleistungen und `DREIECK` für Dreiecksgeschäfte. Eine Rechnung mit einem anderen Schlüssel steht nicht in der Liste.

## Die Meldung speichern

1. Öffnen Sie **Finanzen → Berichte → Meldungen und DATEV**.
2. Klicken Sie auf **Zusammenfassende Meldung**.
3. Wählen Sie **Monat** oder **Quartal** und die richtigen Daten. Bleiben Sie das ganze Jahr bei derselben Art von Zeitraum.
4. Korrigieren Sie alles unter **Kunden ohne verwendbare USt-IdNr.**. Steht als Grund **Fehlt**, tragen Sie die Nummer im Verzeichnis ein und kommen Sie zurück. Stand auf der Rechnung eine falsche Nummer, hilft das Verzeichnis nicht. [Berichtigen Sie sie in der Meldung](#einen-beleg-in-der-meldung-berichtigen).
5. Klicken Sie auf **Importdatei speichern**.

![Die Liste mit einem österreichischen Kunden, der Schaltfläche zum Speichern der Importdatei und dem Formular zum Vermerken des Exports](images/eu-sales-list.png)

Die Schaltfläche fehlt oder ist grau, solange eine USt-IdNr. fehlt oder das falsche Format hat. Die App prüft nur das Format. Sie fragt keine Behörde, ob die Nummer gültig ist.

## Was die Datei enthält

Für Ihre Steuerberatung. Die Datei ist für den Import in das Formular des Bundeszentralamts für Steuern (BZSt) bei ELSTER geschrieben. Dieser Import wurde nicht getestet.

- *Name:* `ZM_ENTWURF_2026-10-01_2026-12-31_1.csv`, mit dem ersten und letzten Tag des Zeitraums. Die letzte Zahl zählt die Dateien.
- *Format:* Text in UTF-8, Spalten durch Kommas getrennt. Die erste Zeile ist `#v3.0`, die zweite Zeile enthält die Überschriften.

| Spalte | Inhalt |
| --- | --- |
| `Umsatzsteuer-Identifikationsnummer (USt-IdNr.)` | USt-IdNr. des Kunden ohne Leerzeichen |
| `Summe (Euro)` | Summe des Zeitraums in vollen Euro. Die Cent werden abgeschnitten. |
| `Art der Leistung` | `L` Waren, `S` Dienstleistungen, `D` Dreiecksgeschäft |

- *Enthalten:* eine Zeile je USt-IdNr. und Art. Gutschriften mindern die Zeile in dem Zeitraum, in dem sie geschrieben wurden.
- *Nicht enthalten:* Zeilen mit 0 Euro, Namen, Belegnummern sowie Ihr eigener Name und Ihre USt-IdNr. Der Zeitraum steht nicht in der Datei, nur in ihrem Namen.
- *Größe:* 1.500 Zeilen. Eine längere Liste ergibt mehrere Dateien.

Die Schaltflächen CSV und XLSX speichern eine andere Datei für Ihre eigene Kontrolle: jede Zeile mit den Belegen dahinter und die Kunden, die nicht in die Liste aufgenommen werden können. Das ist nicht die Datei für die Behörde. Klicken Sie auf dem Bildschirm auf eine USt-IdNr., um ihre Belege zu sehen.

## Vermerken, was Sie übergeben haben

Die App kann spätere Änderungen finden, aber nur, wenn sie weiß, was Sie übergeben haben.

1. Gehen Sie unter der Liste zu **Export vermerken**.
2. Geben Sie unter **Exportiert am** den Tag ein.
3. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

Damit speichern Sie einen Vermerk in der App. Dabei wird nichts gesendet. Die App weiß nicht, was wirklich gemeldet wurde.

## Einen Beleg in der Meldung berichtigen

Verwenden Sie das, wenn eine Rechnung die falsche USt-IdNr. hat oder ein Beleg zu einem früheren Zeitraum gehört.

1. Klicken Sie in der Liste auf die USt-IdNr. oder unter **Kunden ohne verwendbare USt-IdNr.** auf den Kunden.
2. Klicken Sie neben dem Beleg auf **In Meldung berichtigen**.
3. Geben Sie die richtige **USt-IdNr.** ein oder **Ein Tag im zugehörigen Zeitraum**.
4. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

Die gedruckte Rechnung bleibt, wie sie ist. Steht darauf eine falsche USt-IdNr., fragen Sie Ihre Steuerberatung, ob die Rechnung ersetzt werden muss.

## Eine Berichtigungsdatei speichern

Wenn sich nach dem Vermerken des Exports etwas ändert, zeigt die Tabelle **Änderungen seit dem letzten Export** den alten und den neuen Betrag.

1. Klicken Sie auf **Berichtigungsdatei speichern**.
2. Wenn Sie die Datei übergeben haben, vermerken Sie den Export noch einmal.

Der Name dieser Datei beginnt mit `ZM_BERICHTIGUNG_ENTWURF`. Sie hat dieselben Spalten, aber nur die geänderten Zeilen mit ihrem vollen neuen Betrag. Eine Zeile, die weggefallen ist, hat den Betrag 0. In der Datei steht nicht, dass sie eine Berichtigung ist. Die App erinnert Sie daran, das im ELSTER-Formular zu kennzeichnen.

## Die Meldung mit den Büchern vergleichen

Öffnen Sie **Werte zur Voranmeldung** für denselben Zeitraum:

| In der Meldung | In den Werten zur Voranmeldung |
| --- | --- |
| Waren (`L`) | Kennzahl 41 |
| Dienstleistungen (`S`) | Kennzahl 21 |
| Dreiecksgeschäfte (`D`) | Kennzahl 42 |

Vergleichen Sie die genauen Beträge, nicht die vollen Euro. Die Zusammenfassende Meldung schneidet die Cent bei jedem Kunden ab, die Voranmeldung nur einmal. Ein paar Euro Differenz sind deshalb normal.

## Die Datei Ihrer Steuerberatung übergeben

Sagen Sie, dass die Datei ein ungeprüfter Entwurf ist. Bitten Sie die Steuerberatung, die USt-IdNrn. und den Zeitraum zu prüfen und zu klären, welche Gutschriften zu einem früheren Zeitraum gehören.

## Bekannte Grenzen

- Die Liste richtet sich nach dem Belegdatum.
- Sie können nicht einen Monat und ein Quartal vermerken, die dieselben Tage umfassen.
- Nur der Inhaber kann einen Beleg in der Meldung berichtigen oder einen Export vermerken.
- Ist die Kleinunternehmerregelung eingeschaltet, prüft die App nicht, ob eine Meldung fällig ist.
