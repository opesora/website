# Mit Werkstattaufträgen arbeiten

Ein Werkstattauftrag ist für eine Arbeit gedacht, bei der Sie eine Art von Teil aus Ihrem Lager verwenden und Ihre Arbeitszeit dazurechnen. Er wurde für Werkstätten gemacht, die Fahrzeuge reparieren, und fragt deshalb nach einem Fahrzeug. Für Beratung oder andere Leistungen ohne Teile verwenden Sie [Angebote](quotes.md) oder [Projekte](projects.md).

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

Sie brauchen einen Kunden und mindestens einen [Lagerartikel](stock.md#einen-lagerartikel-anlegen) mit Bestand.

## Einen Auftrag von Anfang bis Ende bearbeiten

1. Öffnen Sie **Lager → Werkstattaufträge** und klicken Sie auf **Neuer Auftrag**.
2. Geben Sie eine **Referenz** ein, zum Beispiel `J-1`. Wählen Sie unter **Kunde**, für wen Sie arbeiten, und dann das Teil.
3. Geben Sie unter **Fahrzeug** das Kennzeichen ein, dazu die Menge und den Preis für ein Teil ohne Steuer.
4. Klicken Sie auf **Vorschau** und **Bestätigen**. Noch hat nichts Ihr Lager verlassen.
5. Wenn Sie das Teil entnehmen, klicken Sie auf **Teile ausgeben**. Schreiben Sie unter **Nachweis**, was Sie getan haben, zum Beispiel `Fitted`. Bestätigen Sie.
6. Wenn die Arbeit fertig ist, klicken Sie auf **Auftrag abschließen**. Geben Sie unter **Arbeitslohn** einen Betrag ohne Steuer ein, zum Beispiel `80`, und den Nachweis, zum Beispiel `Tested`. Bestätigen Sie.
7. Klicken Sie auf **Lieferung abrechnen**. Prüfen Sie den **Steuerschlüssel**. Bestätigen Sie.

![Ein abgeschlossener Werkstattauftrag mit einem Teil, dem Arbeitslohn und der Rechnung](images/job-card.png)

Die Rechnung enthält das Teil und die Arbeit. Klicken Sie auf ihre Nummer, um sie zu öffnen und [den Zahlungseingang zu erfassen](invoices.md#geld-vom-kunden-erfassen).

**Marge vor Lohnkosten** zeigt, was nach den Kosten des Teils übrig bleibt. Was Ihre eigene Zeit kostet, ist nicht enthalten.

## Grenzen und Korrekturen

- Ein Werkstattauftrag hat nur eine Art von Teil. Wenn Sie zwei brauchen, schreiben Sie einen zweiten Auftrag oder eine normale Rechnung.
- Wenn Sie nicht alle Teile brauchen, klicken Sie auf **Rest stornieren**, bevor Sie den Auftrag abschließen.
- Wenn der Preis zu hoch war, öffnen Sie die Rechnung und [schreiben Sie eine Gutschrift](invoices.md#eine-gutschrift-schreiben). Der Bestand ändert sich dabei nicht.
- Ein Teil, das schon eingebaut ist, können Sie nicht zurückgeben.
