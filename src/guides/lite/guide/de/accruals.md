# Erträge und Kosten dem richtigen Jahr zuordnen

Diese Funktion braucht einen deutschen [Kontenrahmen](chart.md). Wenn Ihr Unternehmen die [EÜR](chart.md#bilanz-oder-eür-wählen) verwendet, brauchen Sie sie nicht. Die Seite steht dann nicht in Ihrem Menü.

Eine Jahresbilanz soll alle Kosten in dem Jahr zeigen, zu dem sie gehören, egal wann Sie zahlen. Wenn Sie im Oktober eine Jahresversicherung bezahlen, gehören drei Monate zu diesem Jahr und neun zum nächsten. Eine *Abgrenzung* ist eine Buchung, die einen solchen Betrag dem richtigen Jahr zuordnet.

Die meisten kleinen Unternehmen haben nur wenige davon. Fragen Sie Ihre Steuerberatung, welche für Sie wichtig sind. Viele lassen kleine Beträge weg.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Den passenden Fall finden

Alles steht auf der Seite **Finanzen → Abschluss → Abgrenzung und Abschluss**.

| Was passiert ist | Beispiel | Was Sie tun können |
| --- | --- | --- |
| Sie haben dieses Jahr eine Rechnung bekommen, aber ein Teil ist für das nächste Jahr | Jahresversicherung | [Die Rechnung aufteilen](#eine-rechnung-auf-zwei-jahre-aufteilen) |
| Sie haben dieses Jahr etwas berechnet, das Sie erst nächstes Jahr leisten | Jahreswartung, im Voraus bezahlt | Dasselbe, mit der Position Ihrer Rechnung |
| Sie haben dieses Jahr etwas verbraucht, aber die Rechnung kommt nächstes Jahr | Strom für Dezember | [Kosten ohne Rechnung erfassen](#kosten-ohne-rechnung-erfassen) |
| Kosten werden kommen, aber Sie wissen nicht genau, wie hoch oder wann | Die Arbeit der Steuerberatung an Ihrem Jahresabschluss | [Eine Rückstellung bilden](#eine-rückstellung-bilden) |
| Dieselbe Buchung kommt jeden Monat wieder | Leasing eines Druckers | [Eine Dauerbuchung einrichten](#eine-dauerbuchung-einrichten) |

## Eine Rechnung auf zwei Jahre aufteilen

In diesem Beispiel bekommt Studio Atlas am 1. Oktober 2026 eine Versicherungsrechnung über 1.200 €. Sie gilt von Oktober 2026 bis September 2027. [Erfassen Sie die Rechnung](bills.md) zuerst wie gewohnt. Sie weist keine Umsatzsteuer aus, wählen Sie also den Steuerschlüssel FREI. Danach:

1. Öffnen Sie **Finanzen → Abschluss → Abgrenzung und Abschluss** und klicken Sie auf **Rechnungsabgrenzung**.
2. Klicken Sie auf **Betrag abgrenzen**.
3. Wählen Sie unter **Rechnung, Position oder Buchung** die Versicherungsrechnung.
4. Geben Sie unter **Leistung von** den 01.10.2026 und unter **Leistung bis** den 30.09.2027 ein.
5. Klicken Sie auf **Buchung prüfen**. Sie sehen eine Buchung über 900 € am 31. Dezember.
6. Klicken Sie auf **Testbuchung bestätigen**.

![Der Plan der Versicherung: 900 Euro abgegrenzt und neun offene Buchungen über 100 Euro von Januar bis September 2027](images/accrual-deferral.png)

Ein Monat kostet 100 €. Oktober, November und Dezember sind 300 €, und sie bleiben in 2026. Die übrigen 900 € warten in der Bilanz unter *Aktive Rechnungsabgrenzung*. Das bedeutet: bezahlt, aber noch nicht genutzt.

Im nächsten Jahr kommen jeden Monat 100 € zurück in die Kosten. Die App tut das nicht von allein. Siehe [Fällige Buchungen buchen](#fällige-buchungen-buchen).

Die Beträge verstehen sich ohne Umsatzsteuer, denn die Umsatzsteuer wartet nicht. Erledigen Sie das, bevor Sie [das Jahr abschließen](year-end.md). Sobald das Jahr der Rechnung gesperrt ist, können Sie die Rechnung nicht mehr aufteilen.

Wenn der Vertrag früher endet, klicken Sie auf **Rest auflösen**.

## Kosten ohne Rechnung erfassen

Sie haben im Dezember Strom für etwa 500 € verbraucht, aber die Rechnung kommt erst im Januar.

1. Klicken Sie auf **Rückstellungen und ausstehende Rechnungen**.
2. Klicken Sie auf **Ausstehende Rechnung**.
3. Wählen Sie das **Aufwandskonto** für die Kosten.
4. Geben Sie unter **Betrag** `500` ein, als **Datum** den 31.12.2026 und einen **Grund**.
5. Klicken Sie auf **Buchung prüfen**. Sie sehen zwei Buchungen: die Kosten am 31. Dezember und die Gegenbuchung am 1. Januar.
6. Klicken Sie auf **Testbuchung bestätigen**.

Wenn die Rechnung kommt, erfassen Sie sie wie gewohnt. Die Buchung vom 1. Januar zieht 500 € ab. Das nächste Jahr trägt also nur die Differenz zwischen Ihrer Schätzung und der echten Rechnung.

## Eine Rückstellung bilden

Eine *Rückstellung* ist ein Betrag, den Sie in Ihren Büchern für erwartete Kosten zurücklegen. Dabei fließt kein Geld. In diesem Beispiel erwarten Sie, dass Ihre Steuerberatung 3.000 € für den Jahresabschluss 2026 berechnet.

1. Klicken Sie auf **Rückstellungen und ausstehende Rechnungen** und dann auf **Rückstellung bilden**.
2. Wählen Sie unter **Art** den Eintrag **Abschluss und Prüfung**. Die App schlägt die Konten vor.
3. Geben Sie unter **Betrag** `3000` ein, als **Datum** den letzten Tag des Jahres und einen **Grund**.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Wenn im nächsten Jahr die Rechnung kommt, zum Beispiel über 2.600 €:

1. Erfassen Sie die Rechnung.
2. Gehen Sie zurück zur Rückstellung und klicken Sie auf **Verbrauchen**.
3. Geben Sie das Datum und `2600` ein, wählen Sie die **Eingangsrechnung** und geben Sie einen Grund ein.
4. Bestätigen Sie. Von der Rückstellung sind noch 400 € übrig.
5. Den Rest brauchen Sie nicht. Klicken Sie auf **Auflösen**, geben Sie das Datum, `400` und einen Grund ein und bestätigen Sie. Die 400 € zählen als Ertrag.

Bleibt eine Rückstellung über ein Jahresende hinaus bestehen, prüfen Sie, ob der Betrag noch stimmt. Wenn ja, klicken Sie auf **Als geprüft vermerken**.

## Eine Dauerbuchung einrichten

Verwenden Sie das für eine Buchung, die immer denselben Betrag hat und keine Vorsteuer enthält, die Sie zurückbekommen. Hat eine Rechnung Umsatzsteuer, erfassen Sie stattdessen die Rechnung.

1. Klicken Sie auf **Dauerbuchungen** und dann auf **Neue Dauerbuchung**.
2. Geben Sie einen **Text** ein, zum Beispiel `Druckerleasing`.
3. Wählen Sie unter **Soll** das Konto der Kosten. Wählen Sie unter **Haben** die Bank oder ein anderes Konto.
4. Geben Sie den **Betrag** und die **Erste Buchung** ein.
5. Wählen Sie den **Rhythmus**: monatlich, vierteljährlich oder jährlich.
6. Wählen Sie unter **Laufzeit**, wie lange es weitergeht.
7. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Damit ist nur der Plan gespeichert. Die App schlägt jede Buchung vor, wenn ihr Tag gekommen ist.

## Fällige Buchungen buchen

Die App bucht nie von selbst eine geplante Buchung. Erledigen Sie das am Ende jedes Monats:

1. Klicken Sie auf **Fällige Buchungen**.
2. Geben Sie unter **Fällig bis** den letzten Tag des Monats ein.
3. Prüfen Sie die Liste. Entfernen Sie das Häkchen bei allem, was Sie jetzt nicht buchen möchten.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Im Beispiel hat die Liste am 31. Januar 2027 eine Zeile: 100 € für die Versicherung.

Wenn eine Dauerbuchung einmal nicht nötig ist, klicken Sie auf **Auslassen** und geben einen Grund an. Ist der Monat schon gesperrt, nimmt die App den ersten offenen Tag.

## Einen Fehler korrigieren

Klicken Sie neben der Buchung auf **Buchung stornieren**. Die App bucht das Gegenteil. Hat sich die Rechnung geändert, nachdem Sie sie aufgeteilt haben, weist die App Sie darauf hin. Klicken Sie dann auf **Rest auflösen** und teilen Sie die Rechnung neu auf.

## Sehen, was noch offen ist

**Checkliste** zeigt, was für ein Jahr noch nicht erledigt ist. [Das Jahr abschließen](year-end.md#die-checkliste-durchgehen) erklärt sie.
