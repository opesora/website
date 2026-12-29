# Eine Liste der Anlagegüter führen

Diese Funktion braucht einen deutschen [Kontenrahmen](chart.md). Ohne ihn erfassen Sie eine Maschine oder einen Computer als normale Eingangsrechnung und fragen Ihre Buchhaltung, was am Jahresende zu tun ist.

Ein *Anlagegut* ist etwas, das Sie einmal kaufen und jahrelang nutzen, zum Beispiel ein Transporter, eine Maschine oder ein Computer. Der volle Preis zählt nicht zu den Kosten des ersten Jahres. Sie verteilen ihn auf die Jahre, in denen Sie die Sache nutzen. Der Teil für jedes Jahr heißt *Abschreibung*. Was danach übrig bleibt, ist der *Buchwert*.

Sie brauchen dieses Kapitel nur, wenn Sie solche Dinge kaufen oder besitzen. Kleine Werkzeuge und Papier sind normale Kosten.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde. Wie lange Sie eine Sache nutzen und welche Methode gilt, sind Steuerfragen. Fragen Sie Ihre Steuerberatung.

## Ein Anlagegut kaufen

In diesem Beispiel kauft Studio Atlas am 1. Oktober 2026 einen Transporter für 7.200 € plus Umsatzsteuer und will ihn sechs Jahre nutzen.

1. Öffnen Sie **Einkauf → Eingangsrechnungen** und klicken Sie auf **Neue Eingangsrechnung**.
2. Geben Sie den Lieferanten, die Referenz und das Datum ein.
3. Wählen Sie unter **Kostenart** den Eintrag **Anlagegut**. Weitere Felder erscheinen.
4. Geben Sie die Beschreibung `Van` und unter **Netto** `7200` ein und wählen Sie den **Steuerschlüssel**. Die Umsatzsteuer funktioniert wie bei jeder anderen Rechnung.
5. Wählen Sie unter **Vorschlag zur Nutzungsdauer** den Eintrag `Personenkraftwagen und Kombiwagen · 6 · 4.2.1`. Die 6 ist die Zahl der Jahre, und die letzte Nummer ist die Zeile in der amtlichen AfA-Tabelle, der Liste üblicher Nutzungsdauern. Die App füllt Konto und Nutzungsdauer aus.
6. Prüfen Sie **Angeschafft am** und **In Betrieb ab**.
7. Hängen Sie die Rechnung an, klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Die Liste der Nutzungsdauern ist nur ein Anhaltspunkt. Unter **Nutzungsdauer, Jahre** können Sie eine andere Zahl eingeben.

## Den Plan ansehen

Öffnen Sie **Finanzen → Abschluss → Anlagen** und klicken Sie auf den Namen des Anlageguts.

![Der Transporter in der Liste: Anschaffungskosten 7.200, abgeschrieben 300, Buchwert 6.900 und der Plan bis 2032](images/asset-register.png)

7.200 € über sechs Jahre sind 1.200 € im Jahr oder 100 € im Monat. 2026 wird der Transporter drei Monate genutzt, deshalb entfallen auf das erste Jahr nur 300 €. Die letzten neun Monate folgen 2032.

| Jahr | Abschreibung | Buchwert am Ende |
| --- | --- | --- |
| 2026 | 300 € | 6.900 € |
| 2027 | 1.200 € | 5.700 € |
| … | 1.200 € | … |
| 2032 | 900 € | 0 € |

Das ist nur ein Plan. In Ihren Büchern steht noch nichts. *Prüfen Sie den Plan jetzt.* Nach der ersten Abschreibung können Sie nur noch den Namen, den Standort und die Notiz ändern.

## Die Abschreibung buchen

Erledigen Sie das einmal im Jahr, bevor Sie [das Jahr abschließen](year-end.md). Sie können es auch jeden Monat tun.

1. Öffnen Sie **Finanzen → Abschluss → Anlagen**.
2. Klicken Sie auf **Abschreibung buchen**.
3. Wählen Sie unter **Bis Ende** den Monat, hier Dezember 2026.
4. Klicken Sie auf **Buchung prüfen**. Die App führt jedes Anlagegut mit seinem Betrag auf, hier 300 €.
5. Klicken Sie auf **Testbuchung bestätigen**.

Sie können einen Monat nicht doppelt buchen. Wenn Sie es noch einmal versuchen, findet die App nichts zu buchen.

## Die Regel für günstige Dinge wählen

In Deutschland gibt es besondere Regeln für Dinge, die wenig kosten, zum Beispiel ein Telefon oder einen Stuhl. Sie heißen *geringwertige Wirtschaftsgüter*. Der Inhaber wählt eine Regel für alle Dinge, die im selben Jahr gekauft werden.

1. Klicken Sie auf **Regel für geringwertige Wirtschaftsgüter**.
2. Geben Sie das **Kalenderjahr** ein.
3. Wählen Sie **Bis 800 EUR sofort** oder **Sammelposten von 250,01 bis 1.000 EUR**. Bei der ersten Regel zählt der Preis ganz zu den Kosten des ersten Jahres. Bei der zweiten werden die Dinge eines Jahres zusammengefasst und auf fünf Jahre verteilt.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Die Beträge verstehen sich ohne Umsatzsteuer. Wenn Sie die Sache erfassen, wählen Sie unter **Abschreibung** die passende Methode: **Geringwertig, sofort** oder **Sammelposten über fünf Jahre**. Sobald ein Anlagegut die Regel verwendet, können Sie sie nicht mehr ändern. Fragen Sie deshalb vorher Ihre Steuerberatung.

## Etwas aufnehmen, das Sie schon haben

- *Sie haben die Rechnung als normale Kosten erfasst.* Öffnen Sie die Rechnung und klicken Sie auf **Als Anlagegut erfassen**.
- *Sie hatten es schon, bevor Sie mit der App begonnen haben.* Geben Sie zuerst das Konto in Ihren [Eröffnungsbeständen](chart.md#eröffnungsbestände-eingeben) ein. Klicken Sie dann auf **Anlagegut erfassen**, wählen Sie unter **Herkunft der Kosten** den Eintrag **Eröffnungsbilanz** und geben Sie den ursprünglichen Preis und die bisherige Abschreibung ein. Die App bucht nichts, weil der Wert schon vorhanden ist.
- *Sie bringen etwas Eigenes ein.* Klicken Sie auf **Anlagegut erfassen** und wählen Sie **Anderes Konto**. Fragen Sie Ihre Buchhaltung, welches Konto und welchen Wert Sie nehmen sollen.

## Ein Anlagegut verkaufen oder verschrotten

1. Klicken Sie in der Liste auf den Namen des Anlageguts und dann auf **Abgang erfassen**.
2. Geben Sie das **Abgangsdatum** ein.
3. Wählen Sie unter **Abgang** den Eintrag **Verschrottet oder verloren** oder **Verkauft mit Rechnung**. Schreiben Sie bei einem Verkauf zuerst die Testrechnung und wählen Sie sie dann hier aus.
4. Geben Sie einen **Grund** ein.
5. Klicken Sie auf **Buchung prüfen**.

Die App bucht die Abschreibung bis zu diesem Monat und nimmt das Anlagegut heraus. Sie zeigt einen **Buchgewinn**, wenn Sie mehr als den Buchwert bekommen haben, und einen **Buchverlust**, wenn es weniger war.

6. Klicken Sie auf **Testbuchung bestätigen**.

## Das ganze Jahr prüfen

Klicken Sie auf **Anlagenspiegel** und geben Sie das **Kalenderjahr** ein. Die Tabelle zeigt, was Sie am 1. Januar hatten, was dazukam, was wegfiel, die Abschreibung und den Wert am 31. Dezember. Im Beispiel endet sie mit 6.900 €.

Ganz unten sagt Ihnen **Stimmt mit der Bilanz überein:**, dass Liste und Bücher denselben Wert haben. Wenn sie voneinander abweichen, fehlt oft ein Anlagegut auf einer der beiden Seiten.

## Einen Fehler korrigieren

| Fehler | Was Sie tun können |
| --- | --- |
| Falscher Monat oder Betrag der Abschreibung | Öffnen Sie unter **Abschreibungsläufe** den letzten Lauf und klicken Sie auf **Lauf zurücknehmen**. |
| Falscher Abgang | Öffnen Sie das Anlagegut und klicken Sie auf **Abgang zurücknehmen**. |
| Falsche Nutzungsdauer oder Methode, noch keine Abschreibung gebucht | Öffnen Sie das Anlagegut und klicken Sie auf **Bearbeiten**. |
| Falsche Nutzungsdauer oder Methode, Abschreibung schon gebucht | **Bearbeiten** ändert das nicht mehr, auch nicht, nachdem Sie den Lauf zurückgenommen haben. Nehmen Sie den Lauf zurück, erfassen Sie eine [Gutschrift zur Rechnung](bills.md) und geben Sie die Rechnung neu ein. |
| Die Rechnung selbst war falsch | Erfassen Sie eine [Gutschrift zur Rechnung](bills.md). |

Ein Lauf in einem abgeschlossenen Jahr bleibt, wie er ist.

## Wenn etwas nicht klappt

| Meldung | Was Sie tun können |
| --- | --- |
| Die Seite fordert Sie nur auf, einen Kontenrahmen zu wählen | [Wählen Sie einen Kontenrahmen](chart.md#skr03-oder-skr04-wählen). |
| **Wählen Sie das Ende eines Monats aus diesem oder einem früheren Jahr, für das noch etwas zu buchen ist. Schließen Sie zuerst das Vorjahr ab und nehmen Sie einen späteren Lauf zurück, bevor Sie einen früheren Monat buchen.** | Bis zu diesem Monat ist alles gebucht, oder der Monat liegt in der Zukunft. |
| **Nehmen Sie zuerst den letzten Schritt zurück und geben Sie einen Grund an. Ein Anlagegut aus einer Rechnung wird mit einer Lieferantengutschrift korrigiert.** | Gehen Sie Schritt für Schritt zurück und beginnen Sie mit dem neuesten. |
