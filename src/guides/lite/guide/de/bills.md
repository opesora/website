# Lieferantenrechnungen und Ausgaben erfassen

Eine Lieferantenrechnung ist eine Rechnung, die Ihnen jemand schickt. In der App heißt sie Eingangsrechnung. Wenn Sie sie eingeben, kennt die App Ihre Kosten, was Sie noch schulden und wann Sie zahlen müssen. Die App bezahlt nichts. Sie zahlen bei Ihrer Bank und erfassen die Zahlung danach hier.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

Es gibt zwei Formulare:

- **Neue Eingangsrechnung** für eine Rechnung, die Sie später bezahlen.
- **Bezahlte Ausgabe** für etwas, das Sie schon bezahlt haben, zum Beispiel eine Fahrkarte.

## Eine Eingangsrechnung erfassen

Cloudhaus Hosting berechnet für Dezember 100 € plus 19 % Steuer.

1. Halten Sie die Rechnung als Datei bereit: PDF, PNG oder JPEG, bis zu 16 MiB. Die App braucht das Original. Wenn Sie nur Papier haben, scannen oder fotografieren Sie es.
2. Öffnen Sie **Einkauf → Eingangsrechnungen** und klicken Sie auf **Neue Eingangsrechnung**.
3. Wählen Sie unter **Lieferant**, von wem die Rechnung kommt. Wenn der Lieferant neu ist, [legen Sie ihn](customers-suppliers.md#einen-lieferanten-anlegen) zuerst an.
4. Geben Sie unter **Referenz** die Rechnungsnummer des Lieferanten ein, zum Beispiel `CH-2201`.
5. Geben Sie das **Datum** ein, das auf der Rechnung steht, und unter **Fällig am** den letzten Tag für die Zahlung.
6. Wählen Sie die **Kostenart**, zum Beispiel **Software**.
7. Schreiben Sie unter **Beschreibung**, was Sie gekauft haben.
8. Geben Sie unter **Netto** den Betrag ohne Steuer ein, zum Beispiel `100`.
9. Wählen Sie den **Steuerschlüssel**, der zur Rechnung passt. Bei einem Lieferanten in Ihrem Land schlägt die App den Regelsteuersatz vor. Nehmen Sie den Satz, der auf der Rechnung steht.
10. Wählen Sie die Datei unter **Originalbeleg**.
11. Klicken Sie auf **Buchung prüfen**.

![Das Formular für eine neue Eingangsrechnung, ausgefüllt für Cloudhaus Hosting](images/bill-form.png)

12. Vergleichen Sie die Summe mit der Summe auf der Rechnung, hier 119,00 €. Klicken Sie dann auf **Testbuchung bestätigen**. Wenn sie abweicht, klicken Sie auf **Bearbeiten** und prüfen Sie Nettobetrag und Steuer.

Die Rechnung bekommt eine eigene Nummer, zum Beispiel `BILL-00001`, oder `TEST-BILL-00001` in einem Übungsunternehmen. Sie erscheint in der Liste. Von dort können Sie das Original jederzeit öffnen.

Das Formular hat Platz für einen Betrag mit einem Steuersatz. Eine Rechnung mit zwei Steuersätzen passt nicht hinein. Öffnen Sie **Einfuhrumsatzsteuer und gemischte Nutzung** nur, wenn Sie Waren importieren oder etwas teilweise privat nutzen. Fragen Sie zu beidem Ihre Steuerberatung.

Wenn der Lieferant eine E-Rechnung als XML-Datei geschickt hat, verwenden Sie **E-Rechnung importieren** unter der Liste. Die App füllt das Formular aus der Datei aus. Siehe [E-Rechnungen lesen und schreiben](e-invoices.md).

## Etwas erfassen, das Sie schon bezahlt haben

1. Öffnen Sie **Einkauf → Eingangsrechnungen** und klicken Sie auf **Bezahlte Ausgabe**.
2. Füllen Sie das Formular wie bei einer Eingangsrechnung aus. Statt der Fälligkeit wählen Sie das **Konto**, von dem Sie bezahlt haben: Bank oder Kasse.
3. Wählen Sie die Datei mit dem Beleg. Ohne sie bleibt die Schaltfläche zum Weitermachen grau.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Die App bucht die Kosten und die Zahlung zusammen. Sie finden diese Buchungen unter **Einkauf → Bezahlte Ausgaben**.

Wenn Beschäftigte etwas mit privatem Geld bezahlt haben, gehört das zu den [Reisekosten](people.md#reisekosten-zurückzahlen).

## Sehen, was Sie zahlen müssen

Öffnen Sie **Einkauf → Lieferantensalden**. **Verbindlichkeiten** ist das, was Sie allen Lieferanten schulden. **Überfällig** ist der Teil, der schon bezahlt sein sollte. Die Liste zeigt zu jeder offenen Rechnung, wann sie fällig ist.

Um Ihre Zahlen mit einem Lieferanten zu vergleichen, wählen Sie ihn über der Liste und speichern Sie das **Lieferantenkonto** als CSV oder XLSX.

## Eine Zahlung erfassen

Bezahlen Sie die Rechnung zuerst bei Ihrer Bank. Danach:

1. Öffnen Sie die Rechnung und klicken Sie auf **Zahlung buchen**.
2. Prüfen Sie das **Datum** und geben Sie eine **Referenz** ein, zum Beispiel den Text der Überweisung.
3. Wählen Sie das **Konto**.
4. Prüfen Sie den **Bruttobetrag**. Dort steht schon der offene Betrag.
5. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Wenn Sie nur einen Teil zahlen, geben Sie diesen Betrag ein. Der Rest bleibt unter **Verbindlichkeiten**. Wenn Sie zu viel gezahlt haben, wird der Rest zum **Lieferantenguthaben**. Das ist Geld, das der Lieferant Ihnen schuldet.

Wenn der Kontoauszug kommt, [ordnen Sie ihn dieser Zahlung zu](bank.md#die-zeilen-abgleichen). Geben Sie die Zahlung nicht noch einmal ein.

## Eine Eingangsrechnung korrigieren

Eine bestätigte Eingangsrechnung können Sie nicht mehr ändern. Korrigieren Sie sie mit einer weiteren Buchung.

### Die Rechnung ist falsch oder Sie bekommen Geld zurück

1. Öffnen Sie die Rechnung und klicken Sie auf **Gutschrift**.
2. Geben Sie eine **Referenz** und den **Grund** ein.
3. Geben Sie den **Bruttobetrag** ein, der wegfällt, also mit Steuer. Für die ganze Rechnung aus dem Beispiel geben Sie `119` ein.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Wenn die ganze Rechnung falsch war, geben Sie sie mit den richtigen Werten noch einmal ein. Sie brauchen eine andere **Referenz** und eine neue Datei, denn die App merkt sich beides. Hängen Sie einen Buchstaben an die Rechnungsnummer an, zum Beispiel `CH-2201-B`.

Wenn Sie schon bezahlt haben, wird der Betrag zum **Lieferantenguthaben**. Klicken Sie auf **Erstattung**, wenn der Lieferant das Geld zurückzahlt. Klicken Sie auf **Guthaben verrechnen**, um es für eine andere Rechnung desselben Lieferanten zu verwenden.

### Die Zahlung ist falsch

1. Öffnen Sie die Rechnung und klicken Sie auf **Zahlung stornieren**.
2. Wählen Sie die Zahlung, geben Sie eine **Referenz** ein und bestätigen Sie wie zuvor.
3. Erfassen Sie die Zahlung noch einmal mit den richtigen Werten.

Machen Sie das, bevor Sie eine Gutschrift erfassen. Die App storniert nur die neueste Buchung einer Rechnung.

## Bei wiederkehrenden Rechnungen Zeit sparen

Öffnen Sie eine Rechnung, die Sie schon erfasst haben, und suchen Sie **Rechnungsvorlagen**. Füllen Sie das Feld **Vorlagenname** aus und klicken Sie auf **Rechnungsvorlage speichern**. Die Vorlage behält Beschreibung und Kostenart, nicht den Betrag.

## Wenn etwas nicht klappt

| Sie sehen | Was Sie tun können |
| --- | --- |
| *This party reference has already been used for that operation.* | Wahrscheinlich haben Sie diese Rechnung schon eingegeben. Suchen Sie sie in der Liste. |
| *Diese Datei wurde bereits erfasst. Prüfen Sie den Originalbeleg.* | Dieselbe Datei gehört zu einer anderen Rechnung. Prüfen Sie, ob Sie die richtige Datei gewählt haben. |
| **Buchung prüfen** ist grau | Ein Feld ist leer, oder die Originaldatei fehlt. |
| Sie finden den Lieferanten nicht | Der Lieferant ist archiviert oder nur als Kunde angelegt. |
