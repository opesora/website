# E-Rechnungen lesen und schreiben

Eine E-Rechnung enthält die Daten einer Rechnung in einer Form, die ein Programm lesen kann. In Deutschland sind zwei Arten üblich. *XRechnung* ist eine reine Datendatei im Format XML. *ZUGFeRD* ist ein PDF, das Sie lesen können und das dieselben Daten in sich trägt. Ein gewöhnliches PDF ist keine E-Rechnung.

Die App kann eine E-Rechnung von einem Lieferanten prüfen. Sie kann auch eine zu Ihrer eigenen Rechnung schreiben. Fragen Sie Ihre Steuerberatung, wann Sie E-Rechnungen senden oder annehmen müssen.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde. Sie sendet auch keine Rechnungen an Kunden.

## Eine E-Rechnung von einem Lieferanten prüfen

Legen Sie den Lieferanten zuerst mit seiner USt-IdNr. im [Verzeichnis](customers-suppliers.md) an. Der Import legt nie einen Lieferanten an.

1. Öffnen Sie **Einkauf** und gehen Sie zu **Eingangsrechnungen**.
2. Wählen Sie unter **E-Rechnung importieren** die XML- oder PDF-Datei.
3. Vergleichen Sie Verkäufer, Käufer, Datum, Positionen und Gesamtbetrag mit Ihrer Bestellung.
4. Lesen Sie **Prüfbefunde**. Bei einem **Fehler** können Sie die Rechnung nicht buchen. Bei einer **Warnung** können Sie es. **Keine Befunde** bedeutet, dass die App nichts gefunden hat.
5. Prüfen Sie den Lieferanten und wählen Sie eine **Kostenart**.
6. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

![Eine empfangene E-Rechnung mit Verkäufer, Käufer, einer Position, der Umsatzsteueraufschlüsselung und ohne Befunde](images/e-invoice-import.png)

In der Tabelle **Umsatzsteueraufschlüsselung** zeigt die letzte Spalte die Steuer. `S` bedeutet einen Umsatz mit normaler oder ermäßigter Steuer. `C62` ist der Code für *Stück*.

Die App bewahrt die Datei genau so auf, wie Sie sie bekommen haben. Sie finden sie bei der [Eingangsrechnung](bills.md). Bewahren Sie das Original auch außerhalb der App auf, damit es nie nur ein Exemplar gibt.

Gibt es einen Fehler, tippen Sie die Rechnung nicht von Hand ab, um ihn zu umgehen. Bitten Sie den Lieferanten um eine berichtigte Datei.

### Was die App lesen kann

| Wird angenommen | Wird nicht angenommen |
| --- | --- |
| XRechnung 3.0 als XML, bis 1 MiB | Ein gewöhnliches PDF oder ein Scan |
| ZUGFeRD oder Factur-X als PDF, bis 16 MiB, mit dem Profil EN 16931 oder EXTENDED | Die Profile MINIMUM und BASIC WL |
| Rechnungen und Gutschriften | Rechnungskorrekturen vom Typ 384 |
| Ein Steuersatz je Rechnung: 19 %, 7 % oder 0 % | Mehrere Steuersätze in einer Rechnung. Sie können sie lesen, aber nicht buchen. |

Die App prüft Pflichtangaben, Summen und Steuer. Auf dem Bildschirm steht *Kernregeln offline geprüft. Keine vollständige KoSIT-Validierung.* KoSIT ist die öffentliche Stelle, die das amtliche Prüfprogramm herausgibt. Die App prüft nicht, ob die Rechnung inhaltlich stimmt oder ob die USt-IdNr. gültig ist.

## Eigene E-Rechnungen vorbereiten

Das Unternehmen muss seinen Sitz in Deutschland haben. Die App schreibt nur dann eine E-Rechnung, wenn beim Ausstellen der Testrechnung alle Angaben vorhanden sind.

1. Öffnen Sie **Einstellungen → Länderstand** und klicken Sie auf **Nummernkreise festlegen**.
2. Ihr eigenes Unternehmen hat schon seine Nummernkreise. Geben Sie bei einem Übungsunternehmen ein **Präfix** für **Rechnungen** und ein anderes für **Gutschriften und Stornorechnungen** ein, zum Beispiel `RE-2026-` und `GS-2026-`, und klicken Sie auf **Speichern**. Seine Rechnungen bekommen weiterhin `TEST-`Nummern.
3. Öffnen Sie **Einstellungen → Firmendesign**. Geben Sie Adresse und Steuernummer oder USt-IdNr. ein. Geben Sie unter **Angaben für E-Rechnungen** Ansprechpartner, Telefon, E-Mail und IBAN ein. Klicken Sie auf **Speichern**.
4. Gehen Sie zurück zu **Länderstand**. Ergänzen Sie alles unter **Noch offen**.
5. Tragen Sie beim Kunden im [Verzeichnis](customers-suppliers.md) eine Adresse, ein Land und einen Ansprechpartner mit E-Mail-Adresse ein. Wählen Sie unter **Rechnungsform**, was der Kunde möchte.

Danach prüft die App jede Rechnung, bevor sie sie ausstellt. Fehlt eine Pflichtangabe wie die Adresse, nennt sie die Angabe und stellt die Rechnung nicht aus. Fehlt nur eine Angabe für die E-Rechnung, zum Beispiel die Telefonnummer oder die IBAN, stellt sie die Rechnung ohne E-Rechnung aus. In Ihrem eigenen Unternehmen lehnt sie die Rechnung dann stattdessen ab und nennt die Angabe, weil die Datei nicht nachträglich hinzugefügt werden kann. Es wird keine Nummer verbraucht. Bei einem als privat gekennzeichneten Kunden verlangt die App diese Angaben für die E-Rechnung nicht.

Ein öffentlicher Auftraggeber kann eine **Leitweg-ID für E-Rechnungen** haben. Das ist die Kennung, mit der eine Rechnung die richtige Stelle erreicht. Geben Sie sie beim Kunden ein.

## Die Dateien einer Testrechnung speichern

1. [Stellen Sie die Testrechnung aus](invoices.md) und lassen Sie die App ihr PDF speichern.
2. Öffnen Sie **Umsatz → Rechnungen** und suchen Sie die Rechnung unter **PDF-Verlauf**.
3. Klicken Sie auf **E-Rechnung speichern (XRechnung)** oder **ZUGFeRD-Datei speichern (PDF)**.
4. Die App bietet an, eine Übergabe zu erfassen. Klicken Sie auf **Abbrechen**, wenn Sie sich die Datei nur ansehen wollten.

Steht in der Zeile **Keine E-Rechnung. Bei Ausstellung fehlte:**, fehlte eine Angabe. Sie können die Datei nicht nachträglich hinzufügen. Ergänzen Sie die Angaben, [stornieren Sie die Testrechnung](invoices.md) und stellen Sie eine neue aus.

## Erfassen, wie der Kunde sie bekommen hat

1. Klicken Sie neben der Rechnung auf **Übergabe erfassen**.
2. Füllen Sie **Übergeben am**, **Übergabeweg** und **Dateien** aus. In **Empfänger (optional)** kann eine E-Mail-Adresse stehen.
3. Klicken Sie auf **Übergabe speichern**.

Das ist nur ein Vermerk. Die App sendet nichts und weiß nicht, ob die Datei angekommen ist. Senden Sie keine Testrechnung an einen echten Kunden.

Bei manchen Kunden bietet die App das PDF allein nicht an. Dann steht dort **Dieser Kunde muss eine E-Rechnung erhalten. Nur PDF steht deshalb nicht zur Wahl.** Das folgt Regeln, die keine Steuerberatung geprüft hat.

## Was die Dateien enthalten

Für Ihre Steuerberatung.

| | XRechnung | ZUGFeRD |
| --- | --- | --- |
| Name | `TEST-INV-00001.xml` | `TEST-INV-00001.pdf` |
| Format | XRechnung 3.0 in der Syntax UBL | Das PDF der Rechnung mit dem Anhang `factur-x.xml`, Profil EN 16931. Bei einem Kunden mit Leitweg-ID ist der Anhang `xrechnung.xml`. |

Beide enthalten dieselben Daten:

- Nummer, Datum, Fälligkeit und den Typ: 380 für eine Rechnung, 381 für eine Gutschrift oder Stornorechnung
- nur in einem Übungsunternehmen: den Hinweis `TEST ONLY. Keine echte Rechnung. Keine Zahlung.`
- die Referenz, die Sie beim Ausstellen der Rechnung eingegeben haben, oder die Leitweg-ID
- Name, Adresse, Steuernummer oder USt-IdNr. und Ansprechpartner des Verkäufers sowie Name, Adresse und E-Mail des Käufers
- Positionen mit Menge, Einheit, Preis und Steuersatz
- Nettobetrag, Steuer je Satz, Gesamtbetrag, IBAN und Lieferdatum

*Nicht enthalten:* Ihr Logo und Ihr Layout.

Im Dezember 2026 haben die Hersteller 39 erfundene Beispielrechnungen mit dem KoSIT-Programm geprüft. Das sagt etwas über die Form der Dateien. Es sagt nicht, dass die Steuer oder der Text einer Rechnung richtig ist.

## Die Datei mit der Rechnung vergleichen

Wählen Sie unter **E-Rechnung importieren** Ihre eigene XML-Datei. Die App zeigt ihren Inhalt. Vergleichen Sie Nummer, Daten, Steuer und Gesamtbetrag mit dem PDF. Buchen Sie sie nicht als Eingangsrechnung. Die Steuer wird je Position gerundet. Sie kann deshalb um einige Cent von der Steuer auf die Summe abweichen.

## Die Dateien Ihrer Steuerberatung übergeben

Sagen Sie, dass niemand diese Dateien geprüft hat. Bitten Sie die Steuerberatung zu prüfen: die Steuerhinweise bei Verkäufen ohne Steuer, den Typ der Gutschriften und wie Sie empfangene E-Rechnungen aufbewahren müssen.

## Bekannte Grenzen

- One-Stop-Shop-Umsätze werden abgelehnt, sobald Nummernkreise gespeichert sind.
- Für nicht steuerbare Umsätze gibt es keine E-Rechnung.
- Bei Waren, die in ein anderes EU-Land gehen, braucht die Lieferadresse eine Postleitzahl und einen Ort. Sonst gibt es keine E-Rechnung.
- Das Paket für die Buchhaltung enthält die XRechnung Ihrer eigenen Rechnungen nicht.
