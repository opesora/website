# Einen Kontenrahmen wählen

Ein *Konto* sammelt alles von einer Art: das Geld auf der Bank, die Kosten für Büromaterial, die Verkäufe. Ein *Kontenrahmen* ist die nummerierte Liste aller Konten. Sie müssen die Nummern nicht kennen. Die App wählt das Konto für jede Testrechnung, jede Eingangsrechnung und jede Zahlung selbst.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Entscheiden, ob Sie einen brauchen

| Ihr Unternehmen | Was Sie tun können |
| --- | --- |
| Es hat seinen Sitz nicht in Deutschland | Nichts. Die App verwendet Konten mit einfachen Namen wie Bank, Umsatz und Büro. Weiter geht es mit [Ihren Eröffnungsbeständen](#eröffnungsbestände-eingeben). |
| Es hat seinen Sitz in Deutschland, und Sie möchten nur Angebote, Testrechnungen und Eingangsrechnungen ausprobieren | Vorerst nichts. Sie können später einen Kontenrahmen wählen. |
| Es hat seinen Sitz in Deutschland, und Sie möchten die Bilanz in der deutschen Form, eine Liste der Anlagegüter oder Abgrenzungen | Wählen Sie einen Kontenrahmen. |

Die App enthält die beiden üblichen deutschen Kontenrahmen SKR03 und SKR04. Beide enthalten weitgehend dieselben Konten, nur mit anderen Nummern. Keiner ist besser. Fragen Sie Ihre Steuerberatung, mit welchem sie arbeitet, und nehmen Sie diesen.

## SKR03 oder SKR04 wählen

Das geht in [Schritt 1 der geführten Einrichtung](create-business.md#schritt-1-beschreiben-sie-ihr-unternehmen) oder später:

1. Öffnen Sie **Einstellungen → Kontenrahmen**.
2. Wählen Sie den **Kontenrahmen**.
3. Lassen Sie **Länge der Sachkonten** auf 4, außer Ihre Steuerberatung nennt Ihnen eine andere Zahl.
4. Klicken Sie auf **Verwenden:** mit dem Namen des Kontenrahmens.
5. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

*Sie wählen den Kontenrahmen nur einmal.* Die App kann ihn später nicht austauschen. Wenn Sie den falschen gewählt haben, legen Sie ein neues Unternehmen an.

Hat Ihr Unternehmen schon Buchungen, nennt die App deren Anzahl. Die Buchungen bleiben, wie sie sind, und erscheinen unter den neuen Nummern.

## Sehen, welches Konto wofür verwendet wird

Die Tabelle **Konten für automatische Buchungen** zeigt das Konto hinter jeder Art von Buchung. Bei SKR03 landen zum Beispiel Testrechnungen mit 19 % Umsatzsteuer auf dem Konto 8400, und das Geld auf Ihrer Bank steht auf dem Konto 1200.

So verwenden Sie ein anderes Konto:

1. Klicken Sie in der Zeile auf **Bearbeiten**.
2. Wählen Sie das **Konto**.
3. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

Das geht nur, solange auf dem Konto nichts gebucht ist. Danach steht dort **Bebucht**.

## Ein Konto hinzufügen, umbenennen oder ausblenden

Unter dieser Tabelle steht die Liste **Konten**. Geben Sie unter **Suchen** eine Nummer oder ein Wort ein, um ein Konto zu finden.

- *Hinzufügen:* Klicken Sie auf **Konto anlegen**. Geben Sie **Kontonummer** und **Name** ein und wählen Sie ein **Ähnliches Konto**. Das neue Konto erscheint in den Berichten in derselben Zeile wie das ähnliche.
- *Umbenennen:* Klicken Sie neben dem Konto auf **Bearbeiten** und geben Sie unter **Eigene Bezeichnung** Ihren Namen ein.
- *Ausblenden:* Klicken Sie auf **Bearbeiten** und setzen Sie ein Häkchen bei **Konto ausblenden**. Das geht nur bei einem Konto ohne Buchungen.

Klicken Sie jedes Mal auf **Änderung prüfen** und **Änderung speichern**. Die App löscht nie ein Konto.

## Bilanz oder EÜR wählen

Oben auf der Seite steht die **Gewinnermittlung**, also die Art, wie Ihr Gewinn berechnet wird.

- **Bilanz** bedeutet: Eine Testrechnung zählt mit ihrem Datum als Ertrag, auch wenn noch niemand bezahlt hat.
- **Einnahmenüberschussrechnung (EÜR)** bedeutet: Einnahmen und Kosten zählen an dem Tag, an dem das Geld fließt.

Die EÜR steht nur Einzelunternehmen und Freiberuflern zur Wahl. Die App erkennt das an der Rechtsform unter **Einstellungen → Firmendesign**. Die Gewinnermittlung gilt für ein ganzes Jahr, und Sie wählen sie, bevor Sie in diesem Jahr etwas buchen. Fragen Sie Ihre Steuerberatung, was für Sie gilt.

Ein Unternehmen mit EÜR hat in seinem Menü keine Bilanz, keine Gewinn- und Verlustrechnung und keine Abgrenzungen. Dafür hat es [eine andere Jahresübersicht](cash-basis.md).

## Eröffnungsbestände eingeben

*Eröffnungsbestände* sind das, was Sie an dem Tag, an dem Sie mit der App beginnen, schon hatten und schuldeten: Geld, Ausstattung, unbezahlte Rechnungen, Schulden. Sie brauchen sie nur, wenn Ihr Unternehmen schon vorher bestand. Wenn Sie ein neues Unternehmen ausprobieren, überspringen Sie diesen Abschnitt.

Erledigen Sie das zuerst, vor allem anderen unter **Finanzen**. Sobald das Unternehmen eine Buchung, eine importierte Bankzeile oder eine Kassenzählung hat, nimmt die App keine Eröffnungsbestände mehr an. Nur der Inhaber kann sie eingeben.

In diesem Beispiel beginnt Studio Atlas am 1. November mit 1.000 € auf der Bank, die der Inhaber eingezahlt hat. Dafür ist ein Kontenrahmen nötig.

1. Öffnen Sie **Finanzen → Importieren**.
2. Wählen Sie unter **Importieren** den Eintrag **Eröffnungsbestände**.
3. Geben Sie den **Stichtag** ein. Das ist der erste Tag Ihrer Bücher in der App, hier der 01.11.2026.
4. Wählen Sie in der ersten Zeile das Konto `1200` und geben Sie unter **Soll** `1000` ein.
5. Wählen Sie in der zweiten Zeile das Konto `0800` und geben Sie unter **Haben** `1000` ein.
6. Prüfen Sie, ob die **Differenz** 0,00 € beträgt. Klicken Sie dann auf **Buchung prüfen**.
7. Vergleichen Sie die Beträge und klicken Sie auf **Testbuchung bestätigen**.

![Das Formular für die Eröffnung: Bank mit 1.000 im Soll, Gezeichnetes Kapital mit 1.000 im Haben, Differenz null](images/chart-opening.png)

*Soll* ist die linke Seite eines Kontos, *Haben* die rechte. Für die Eröffnungsbestände genügt diese Regel: Was Sie *besitzen*, kommt ins Soll. Was Sie *schulden* oder was dem Inhaber gehört, kommt ins Haben. Beide Seiten müssen dieselbe Summe ergeben. Wenn nicht, fehlt etwas.

Geben Sie unbezahlte Ausgangs- und Eingangsrechnungen einzeln ein. Wählen Sie das Konto für Forderungen (Geld, das Sie noch bekommen) oder Verbindlichkeiten (Geld, das Sie noch schulden) und dann in derselben Zeile den Kunden oder Lieferanten, die Referenz und die Fälligkeit. So können Sie später die Zahlung zuordnen. Eine Zeile mit **Kontrollsumme** vergleicht nur die Summe.

Wenn Ihr Unternehmen keinen Kontenrahmen oder eine lange Liste hat, importieren Sie eine Datei. [Eine Datei für den Import vorbereiten](import-formats.md) erklärt die Spalten.

## Wenn etwas nicht klappt

| Meldung | Was Sie tun können |
| --- | --- |
| **Dieses Unternehmen hat bereits einen Kontenrahmen. Er lässt sich nicht austauschen.** | Behalten Sie den Kontenrahmen oder legen Sie ein neues Unternehmen an. |
| **Das Konto … ist bebucht oder fest zugeordnet. Nummer, Verwendung und Sichtbarkeit bleiben bestehen.** | Legen Sie ein neues Konto an und verwenden Sie ab jetzt dieses. |
| **Wählen Sie SKR03 oder SKR04 und eine Kontenlänge von 4 bis 8.** | Korrigieren Sie die Zahl der Stellen. |
