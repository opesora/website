# Personaldaten führen

Hier sammeln Sie, was Sie für die Löhne brauchen: wer für Sie arbeitet, die Stunden, die Urlaubstage und die Reisebelege. Am Ende des Monats speichern Sie eine Datei für die Person oder Firma, die Ihre Löhne berechnet. Das ist Ihr Lohnbüro.

*Die App berechnet keine Löhne, Steuern oder Sozialabgaben.* Sie bezahlt niemanden und schreibt keine Lohnabrechnungen. Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

Nur der Inhaber sieht diese Seiten. Was Sie hier eingeben, sind personenbezogene Daten Ihrer Beschäftigten, und [die Dateien auf Ihrem Computer sind nicht verschlüsselt](where-data-lives.md#ihren-computer-schützen). Geben Sie nur ein, was Sie brauchen. Das Beispiel verwendet den erfundenen Namen `Ada Test`.

Wenn Sie **Personal** nicht im Menü sehen, [blenden Sie das Modul ein](find-your-way.md#nur-anzeigen-was-sie-brauchen).

In jedem Formular klicken Sie auf **Vorschau**, prüfen, was Sie sehen, und klicken auf **Bestätigen**.

## Beschäftigte anlegen

1. Öffnen Sie **Personal → Beschäftigte** und klicken Sie auf **Personal anlegen**.
2. Geben Sie unter **Eintritt** den ersten Arbeitstag ein.
3. Geben Sie die **Personalnummer** ein. Unter dieser Nummer führt Ihr Lohnbüro die Person, zum Beispiel `E-1`. Sie können sie später nicht ändern.
4. Füllen Sie die Felder **Name** und **Arbeitszeitmodell** aus, zum Beispiel `Mon-Fri, 40 h`. Das Modell ist nur eine Notiz.
5. Geben Sie unter **Urlaub zu Beginn** ein, wie viele Urlaubstage die Person noch hat.
6. Bestätigen Sie.

Wenn jemand das Unternehmen verlässt, klicken Sie auf **Austritt erfassen** und geben den letzten Arbeitstag ein. Machen Sie das, bevor Sie die Löhne dieses Monats vorbereiten. Die Einträge der Person bleiben erhalten.

## Arbeitszeit erfassen

1. Öffnen Sie **Personal → Zeiterfassung** und klicken Sie auf **Zeit erfassen**.
2. Wählen Sie das Datum und die Person.
3. Schreiben Sie unter **Arbeitshinweis**, was die Person getan hat.
4. Wählen Sie den Kunden, oder **Intern** für Arbeit im eigenen Unternehmen.
5. Geben Sie unter **Bezahlte Stunden** ein, was Sie der Person bezahlen, und unter **Abrechenbare Stunden**, was der Kunde Ihnen bezahlt. Bei acht Stunden, von denen sechs für den Kunden sind, geben Sie `8` und `6` ein.
6. Bestätigen Sie.

Wenn Sie Projekte verwenden, ist es einfacher, [die Zeit im Projekt zu erfassen](projects.md#ihre-stunden-aufschreiben). Es ist dieselbe Liste.

Wenn Sie **Möglicherweise doppelte Zeiten** sehen, gibt es schon einen Eintrag mit demselben Tag und denselben Stunden. Wenn es wirklich eine zweite Arbeit ist, setzen Sie das Häkchen bei **Ich habe getrennte Einsätze geprüft**.

Ein falscher Eintrag wird nicht gelöscht. Klicken Sie auf **Zeiteintrag stornieren**, geben Sie den Grund ein und erfassen Sie die Zeit neu.

Um einen Eintrag abzurechnen, klicken Sie auf **Stunden abrechnen** und geben den Preis für eine Stunde ein. Prüfen Sie die Steuer. Die App stellt die Testrechnung sofort aus, ohne Entwurf. Mehrere Einträge rechnen Sie einfacher [aus einem Projekt](projects.md#die-arbeit-abrechnen) ab.

## Urlaub und andere Abwesenheit erfassen

1. Öffnen Sie **Personal → Urlaub & Abwesenheit** und klicken Sie auf **Abwesenheit erfassen**.
2. Wählen Sie das Datum und die Person. Ein Eintrag ist ein ganzer Tag. Für eine Woche brauchen Sie also fünf Einträge.
3. Wählen Sie **Urlaubstag**, oder **Andere Abwesenheit**, zum Beispiel bei Krankheit. Schreiben Sie den Grund einer Krankheit nirgends auf.
4. Bestätigen Sie.

Ein Urlaubstag verringert den **Resturlaub**. Um die Tage eines neuen Jahres hinzuzufügen, klicken Sie auf **Urlaub anpassen**.

*Abwesenheit oder Arbeitszeit überschneiden sich* bedeutet, dass die Person an diesem Tag schon Stunden oder eine Abwesenheit hat.

## Reisekosten zurückzahlen

Jemand aus Ihrem Team hat etwas für Sie mit privatem Geld bezahlt.

1. Öffnen Sie **Personal → Reisekosten** und klicken Sie auf **Beleg erfassen**.
2. Wählen Sie das Datum und die Person.
3. Geben Sie den Betrag und unter **Private Referenz** einen Hinweis ein, zum Beispiel `Taxi 14`.
4. Wählen Sie unter **Originalbeleg** die Datei mit dem Beleg und bestätigen Sie.
5. Überweisen Sie der Person das Geld bei Ihrer Bank. Klicken Sie dann neben dem Beleg auf **Bankzahlung buchen** und bestätigen Sie.

Später [gleichen Sie diese Zahlung](bank.md#die-zeilen-abgleichen) mit Ihrem Kontoauszug ab.

## Den Monat für die Löhne vorbereiten

Machen Sie das, wenn der Monat vorbei ist und alle Stunden, Abwesenheiten und Austritte erfasst sind.

1. Öffnen Sie **Personal → Lohnübergabe** und wählen Sie unter **Abrechnungsmonat** den Monat.
2. Klicken Sie auf **Lohndaten prüfen**.
3. Vergleichen Sie die Stunden und Abwesenheiten jeder Person.
4. Klicken Sie auf **Bestätigen**.

![Die Prüfung eines Monats mit den Stunden und Abwesenheiten einer Person](images/payroll-review.png)

*Danach können Sie Zeiten und Abwesenheiten dieses Monats nicht mehr ändern.* Die App erlaubt diesen Schritt an jedem Tag. Prüfen Sie also, ob der Monat wirklich vorbei ist.

5. Speichern Sie unter **Freigegebene Daten** die Datei als CSV oder Excel.
6. Geben Sie die Datei selbst an Ihr Lohnbüro. Sie ist nicht geschützt. Lassen Sie sie deshalb nicht in einem gemeinsamen Ordner liegen.

## Das Ergebnis der Lohnabrechnung eingeben

Ihr Lohnbüro nennt Ihnen für den Monat drei Beträge: die Gesamtkosten, was die Beschäftigten bekommen und was an andere geht, zum Beispiel Steuern und Versicherungen.

1. Schreiben Sie die Beträge in eine CSV-Datei mit genau diesen zwei Zeilen und Ihren eigenen Zahlen:

   ```csv
   period,expense,net,other,replaces
   2026-12,500.00,400.00,100.00,
   ```

   Der erste Betrag muss die Summe der beiden anderen sein. Lassen Sie das Komma am Ende stehen.
2. Öffnen Sie **Personal → Lohnübergabe** und klicken Sie auf **Lohnjournal importieren**.
3. Wählen Sie die Datei, klicken Sie auf **Vorschau** und vergleichen Sie die Beträge.
4. Klicken Sie auf **Bestätigen**.
5. Wenn Sie bei Ihrer Bank bezahlt haben, klicken Sie auf **Bankzahlung buchen**, einmal für **Nettolohn** und einmal für **Sonstige Beträge**.

Wenn das Ergebnis falsch war, importieren Sie eine zweite Datei mit den richtigen Beträgen. Schreiben Sie die Nummer der ersten Buchung, zum Beispiel `TEST-H-9`, hinter das letzte Komma.
