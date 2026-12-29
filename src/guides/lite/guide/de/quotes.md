# Ein Angebot schreiben und zum Auftrag machen

Ein Angebot sagt dem Kunden, was Sie tun werden und was es kostet. Wenn der Kunde zustimmt, erfassen Sie die Annahme. Dann macht die App aus denselben Positionen einen Auftrag und später eine Rechnung. Sie tippen die Positionen nur einmal.

Sie brauchen mindestens einen [Kunden](customers-suppliers.md). Es hilft auch, wenn Ihre [Leistungen](items.md) schon in der App sind.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Ein Angebot schreiben

Studio Atlas bietet Lindenhof Bakery acht Stunden Beratung und einen Workshop-Tag an.

1. Öffnen Sie **Umsatz → Angebote** und klicken Sie auf **Neues Angebot**.
2. Wählen Sie unter **Kunde**, für wen das Angebot ist. Die App trägt die Sprache ein.
3. Prüfen Sie das **Datum** und geben Sie unter **Gültig bis** ein, wie lange Ihr Angebot gilt.
4. Wählen Sie unter **Aus Verzeichnis** die Leistung. Die App fügt eine Position mit Text, Einheit, Preis und Steuer hinzu.
5. Geben Sie unter **Menge** ein, wie viel es ist, zum Beispiel `8`.
6. Wiederholen Sie das für die nächste Leistung. Für Arbeit, die nicht in Ihrer Liste steht, klicken Sie auf **Zeile hinzufügen** und geben Text und Preis selbst ein.
7. Wenn Sie auf eine Position einen Nachlass geben, tragen Sie ihn unter **Rabatt** ein.
8. Prüfen Sie die **Bedingungen**. Sie stammen aus [Ihrem Dokumentdesign](document-setup.md).
9. Vergleichen Sie die Summe. Klicken Sie dann auf **Speichern**.

![Ein Angebot für Lindenhof Bakery mit zwei Positionen und der Summe](images/quote-draft.png)

Das Beispiel ergibt 1.310,00 € netto, 248,90 € Steuer und zusammen 1.558,90 €.

Sehen Sie sich die Steuer in jeder Position an. Die App schlägt eine vor, aber sie kann nicht wissen, was Sie verkaufen. Lesen Sie dazu, [wie die App die Steuer wählt](tax-codes.md#wie-die-app-die-steuer-wählt).

Die App speichert beim Schreiben von selbst einen Entwurf. Wenn Sie die App mittendrin schließen, ist der Entwurf danach noch da.

Als Inhaber sehen Sie unter den Positionen die **Nettomarge**, wenn für Ihre Leistungen Kosten eingetragen sind. Der Kunde sieht sie nie.

## Das Angebot an Ihren Kunden schicken

Die App verschickt keine E-Mails. Sie erstellen ein PDF und schicken es selbst.

1. Öffnen Sie das Angebot und klicken Sie auf **PDF erstellen**.
2. Warten Sie, bis es unter **PDF-Verlauf** erscheint.
3. Klicken Sie auf **Vorschau**, um es anzusehen.
4. Klicken Sie auf **Speichern und Ordner öffnen**. Hängen Sie die Datei dann an Ihre E-Mail an.

Jedes PDF bleibt im Verlauf genau so, wie es war. So sehen Sie immer, was der Kunde bekommen hat.

## Ein Angebot ändern

Öffnen Sie das Angebot, klicken Sie auf **Bearbeiten**, ändern Sie es und klicken Sie auf **Speichern**. Erstellen Sie danach ein neues PDF, denn das alte zeigt noch den alten Text.

Sie können ein Angebot beliebig oft ändern, bis Sie die Annahme erfassen.

Wenn sich der Preis in Ihrer Liste geändert hat, steht bei der Position **Preis wählen**. Klicken Sie auf **Manuell beibehalten** für den alten Preis oder auf **Katalogpreis verwenden** für den neuen.

## Erfassen, dass der Kunde zugestimmt hat

1. Öffnen Sie das Angebot.
2. Wählen Sie unter **Angebotsversion**, was der Kunde angenommen hat. Das ist **Aktuelles Angebot** oder ein älteres PDF.
3. Geben Sie das Datum ein.
4. Geben Sie einen **Annahmenachweis** ein. Schreiben Sie auf, wie der Kunde zugestimmt hat, zum Beispiel `E-mail of 28 December`.
5. Klicken Sie auf **Annahme erfassen**.

![Ein offenes Angebot mit dem Datum und dem Nachweis der Annahme](images/quote-accept.png)

Ab jetzt können Sie das Angebot nicht mehr bearbeiten. Es ist der Beleg für das, was Sie vereinbart haben. Wenn sich später etwas ändert, klicken Sie auf **Duplizieren** und schreiben ein neues.

Wenn der Kunde eine ältere Version angenommen hat, meldet die App: *Diese Version wurde ersetzt und kann nicht mehr angenommen werden.* Klicken Sie auf **Zur erneuten Bestätigung kopieren**. Sie bekommen ein neues Angebot mit dem alten Inhalt. Schicken Sie es dem Kunden noch einmal und erfassen Sie dort die Annahme.

## Aus dem Angebot einen Auftrag machen

1. Öffnen Sie das angenommene Angebot und klicken Sie auf **Auftrag anlegen**. Der Auftrag hat dieselben Positionen und zeigt, aus welchem Angebot er stammt.
2. Wenn die Arbeit erledigt ist, öffnen Sie den Auftrag und klicken Sie auf **Rechnung entwerfen**.

Alle Aufträge finden Sie unter **Umsatz → Aufträge**. Weiter geht es mit [Eine Testrechnung schreiben und korrigieren](invoices.md).

## Ein Angebot wiederverwenden

- Für ein ähnliches Angebot öffnen Sie das alte und klicken auf **Duplizieren**. Die Kopie hat eine neue Nummer und das heutige Datum.
- Für Text, den Sie oft brauchen, öffnen Sie ein Angebot, füllen das Feld **Vorlagenname** aus und klicken auf **Als Vorlage speichern**. Beim nächsten Mal wählen Sie in der Liste der Angebote **Vorlage verwenden**.

## Wenn der Kunde ablehnt

Dafür gibt es keinen eigenen Schritt. Lassen Sie das Angebot, wie es ist. Es wirkt sich nicht auf Ihre Bücher aus. Wenn Sie später offene Angebote suchen, achten Sie in der Liste auf Angebote ohne das Wort *Angenommen*.

## Wenn etwas nicht klappt

| Sie sehen | Was Sie tun können |
| --- | --- |
| Kein Kunde steht zur Auswahl | Legen Sie zuerst den Kunden an. Wenn es ihn schon gibt, ist er vielleicht archiviert. |
| *Die Einheit … wird nicht unterstützt. Wählen Sie einen dieser Codes* | Geben Sie einen Code für die Einheit ein, zum Beispiel `HUR` für Stunden. Siehe [die üblichen Einheiten](items.md#eine-leistung-anlegen). |
| *Geben Sie die Kundenbestellnummer ein, bevor Sie das Angebot annehmen* | Ihr [Arbeitsablauf](document-setup.md#festlegen-welche-schritte-ein-dokument-durchlaufen-muss) verlangt die Bestellnummer des Kunden. Bearbeiten Sie das Angebot und tragen Sie sie ein. |
| **Bearbeiten** fehlt | Das Angebot ist angenommen. Klicken Sie auf **Duplizieren**. |
