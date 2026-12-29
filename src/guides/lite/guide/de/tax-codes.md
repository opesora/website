# Steuerschlüssel einrichten und die Umsatzsteuerübersicht lesen

Die Umsatzsteuer schlagen Sie auf Ihre Verkäufe auf und zahlen sie später an das Finanzamt. Im Alltag heißt sie auch *Mehrwertsteuer*. Die Umsatzsteuer, die Ihnen Lieferanten berechnet haben, dürfen Sie davon abziehen. Sie heißt *Vorsteuer*.

Ein *Steuerschlüssel* sagt der App, wie sie eine Position behandeln soll: welcher Steuersatz gilt, ob sie steuerfrei ist und welcher Hinweis auf dem Beleg steht. Sie brauchen Steuerschlüssel, wenn Sie Umsatzsteuer berechnen oder mit Umsatzsteuer einkaufen. Ein Unternehmen ohne Steuerschlüssel gibt in jeder Position einen Prozentsatz ein. Die Umsatzsteuerübersicht führt diese Positionen dann unter **Ohne Steuerschlüssel**.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

## Vorhandene Schlüssel ansehen

Öffnen Sie **Einstellungen → Steuerschlüssel**. Wenn Sie in der geführten Einrichtung Deutschland gewählt haben, sind die üblichen deutschen Schlüssel schon da:

| Code | Wofür |
| --- | --- |
| UST19 | Verkäufe und Einkäufe mit 19 % Umsatzsteuer |
| UST7 | Verkäufe und Einkäufe mit dem ermäßigten Satz von 7 % |
| FREI | Verkäufe, die von der Umsatzsteuer befreit sind |
| RC | Leistungen, bei denen der Kunde die Umsatzsteuer schuldet und nicht der Verkäufer. Das heißt *Reverse Charge* oder Umkehr der Steuerschuld. |
| EU, EU7 | Waren, die Sie an ein Unternehmen in einem anderen EU-Land verkaufen oder von dort kaufen |
| EUDL | Dienstleistungen für ein Unternehmen oder von einem Unternehmen in einem anderen EU-Land |
| EXPORT | Waren, die in ein Land außerhalb der EU gehen |
| AUSLAND | Dienstleistungen, die außerhalb der EU besteuert werden |

Die App weiß nicht, welcher Schlüssel für einen Verkauf richtig ist. Wenn Sie unsicher sind, fragen Sie Ihre Steuerberatung, bevor Sie etwas anderes als die beiden normalen Sätze verwenden.

## Startschlüssel laden

Wenn die Liste leer ist:

1. Klicken Sie auf **Startschlüssel laden**. Die Auswahl richtet sich nach dem Land Ihres Unternehmens unter **Einstellungen → Firmendesign**.
2. Entfernen Sie die Häkchen bei den Schlüsseln, die Sie nicht brauchen.
3. Geben Sie fehlende Sätze ein. Ein Unternehmen ohne Land bekommt allgemeine Schlüssel, und Sie geben den normalen Satz selbst ein.
4. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

## Einen Steuerschlüssel hinzufügen

1. Klicken Sie auf **Steuerschlüssel hinzufügen**.
2. Geben Sie einen kurzen **Code** ein.
3. Wählen Sie die **Behandlung**, zum Beispiel **Ermäßigter Satz**.
4. Geben Sie den **Satz %** ein.
5. Wählen Sie unter **Verwendet für**, ob der Schlüssel für Verkäufe, Einkäufe oder beides gilt.
6. Geben Sie unter **Name** eine Bezeichnung ein. Sie sehen sie, wenn Sie den Schlüssel auswählen.
7. Wenn ein Hinweistext auf Ihren Belegen stehen muss, geben Sie ihn unter **Hinweis auf Belegen** ein.
8. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

## Einen Steuersatz ändern

Sobald ein Beleg einen Schlüssel verwendet, bleibt dessen Satz fest. So ändern sich alte Belege nicht. Für einen neuen Satz gehen Sie so vor:

1. Klicken Sie neben dem alten Schlüssel auf **Bearbeiten** und geben Sie unter **Gültig bis** seinen letzten Tag ein. Speichern Sie.
2. Fügen Sie einen neuen Schlüssel mit dem neuen Satz hinzu und geben Sie unter **Gültig ab** den ersten Tag ein.

**Archivieren** entfernt einen Schlüssel aus den Auswahllisten. Alte Belege behalten ihn.

## Einen Steuerschlüssel verwenden

- Auf einer Rechnung oder einem Angebot wählen Sie den **Steuerschlüssel** in jeder Position.
- Bei einer Lieferantenrechnung wählen Sie den **Steuerschlüssel** im Formular. Nehmen Sie den Satz, der auf der Rechnung steht.

### Wie die App die Steuer wählt

Für eine neue Position oder Eingangsrechnung schlägt die App das Erste vor, das sie davon findet:

1. die **Übliche steuerliche Behandlung** des Kunden oder Lieferanten
2. die Steuer der Leistung oder des Produkts
3. den Regelsteuersatz, zum Beispiel UST19 in einem deutschen Unternehmen

In zwei Fällen gibt es keinen Vorschlag, und die Steuer beträgt 0 %: Der Kunde oder Lieferant hat keine übliche steuerliche Behandlung und sitzt in einem anderen Land oder zahlt üblicherweise in einer anderen Währung. Oder Ihre Liste enthält mehr als einen Schlüssel für den Regelsteuersatz. Wenn Sie [keine Umsatzsteuer berechnen](#die-kleinunternehmerregelung-verwenden), beginnen Ihre Verkäufe immer mit 0 %.

*Prüfen Sie den Vorschlag immer.* Wenn Sie einen anderen Kunden wählen, richtet sich eine Steuer, die Sie nicht geändert haben, nach dem neuen Kunden. Gespeicherte Positionen behalten ihre Steuer.

Diese beiden Buchungen können Sie in einem deutschen Unternehmen ausprobieren:

1. Stellen Sie eine Testrechnung über 1.000 € mit UST19 und dem Datum 10.11.2026 aus. Die App schlägt 190 € auf. Der Kunde schuldet 1.190 €. Siehe [Eine Testrechnung schreiben und korrigieren](invoices.md).
2. Erfassen Sie eine Lieferantenrechnung über 100 € mit UST19 und dem Datum 12.11.2026. Die Steuer beträgt 19 €, und Sie schulden 119 €. Siehe [Lieferantenrechnungen und Ausgaben erfassen](bills.md).

## Die Umsatzsteuerübersicht lesen

Die Übersicht rechnet einen Monat, ein Quartal oder ein Jahr zusammen.

1. Öffnen Sie **Finanzen → Berichte → Umsatzsteuerübersicht**.
2. Wählen Sie unter **Zeitraum** den Eintrag **Quartal**.
3. Klicken Sie auf **Zurück** oder **Weiter**, bis die richtigen Daten erscheinen.

![Die Umsatzsteuerübersicht des Quartals: 190 Umsatzsteuer, 19 Vorsteuer, 171 Zahllast und keine Differenz zum Hauptbuch](images/vat-report.png)

| Zeile | Im Beispiel | Bedeutung |
| --- | --- | --- |
| **Umsatzsteuer gesamt** | 190 € | Umsatzsteuer auf Ihre Verkäufe |
| **Vorsteuer gesamt** | 19 € | Umsatzsteuer, die Ihnen Lieferanten berechnet haben |
| **Zahllast** | 171 € | Was übrig bleibt: 190 € − 19 € |

Ist die Vorsteuer höher, heißt die letzte Zeile **Erstattung**.

Klicken Sie auf einen Steuerschlüssel, um die Belege hinter dem Betrag zu sehen. Die Schaltflächen CSV und XLSX speichern die Übersicht als Datei.

Ganz unten vergleicht die App die Übersicht mit Ihren Büchern. Dort sollte stehen: **Der Bericht stimmt mit den Steuerkonten überein.** Wenn Sie stattdessen eine Differenz sehen, suchen Sie den Grund, bevor Sie die Zahlen verwenden, oder fragen Sie Ihre Buchhaltung.

Das ist keine Steuererklärung. Für Deutschland zeigt [Die Werte für die Umsatzsteuer-Voranmeldung lesen](vat-return.md) dieselben Beträge nach Zeilen des amtlichen Vordrucks.

## Die Kleinunternehmerregelung verwenden

Manche kleinen Unternehmen berechnen keine Umsatzsteuer. In Deutschland heißt das *Kleinunternehmerregelung*. Ob sie für Sie gilt, sagt Ihnen Ihre Steuerberatung oder das Finanzamt. Die App prüft das nicht, und sie achtet nicht auf Ihre Umsatzgrenze.

1. Klicken Sie auf der Seite **Steuerschlüssel** auf **Regelung einschalten**.
2. Prüfen Sie den Text für Ihre Belege unter **Hinweis auf Belegen**.
3. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

Ab jetzt haben neue Verkaufsbelege 0 % Umsatzsteuer und zeigen den Hinweis. Die Umsatzsteuer auf Ihren Einkäufen wird nicht mehr abgezogen. Sie wird Teil der Kosten: Eine Rechnung über 100 € plus 19 € Umsatzsteuer kostet Sie 119 €.

**Regelung ausschalten** macht das rückgängig. Vorhandene Belege ändern sich nicht.

## Ändern, wann die Umsatzsteuer fällig wird

Dieser Abschnitt erscheint nur bei einem Unternehmen in Deutschland. Normalerweise schulden Sie die Umsatzsteuer, sobald Sie die Rechnung ausstellen, auch wenn der Kunde noch nicht bezahlt hat. Manche Unternehmen dürfen warten, bis der Kunde zahlt. Dafür ist eine Genehmigung des Finanzamts nötig.

1. Klicken Sie unter **Fälligkeit der Umsatzsteuer** auf **Fälligkeit ändern**.
2. Wählen Sie **Mit der Zahlung (Ist-Versteuerung)**.
3. Geben Sie unter **Für Leistungen ab** den ersten Tag ein. Es muss der erste Tag eines Monats sein.
4. Klicken Sie auf **Änderung prüfen** und dann auf **Änderung speichern**.

Die Umsatzsteuerübersicht zeigt die Steuer dann in dem Zeitraum, in dem bezahlt wird. **Noch nicht fällige Umsatzsteuer am Periodenende** zeigt, was noch aussteht.

## Nur einen Teil der Vorsteuer abziehen

Auch dieser Abschnitt erscheint nur bei einem Unternehmen in Deutschland. Sie brauchen ihn nur, wenn ein Teil Ihrer Verkäufe steuerfrei ist und ein anderer nicht. Bei Kosten, die beidem dienen, dürfen Sie dann vielleicht nur einen Teil der Vorsteuer abziehen. Fragen Sie Ihre Steuerberatung nach dem Prozentsatz.

Klicken Sie unter **Gemischte Nutzung von Einkäufen** auf **Üblichen Anteil festlegen** und geben Sie den Prozentsatz ein. Neue Eingangsrechnungen schlagen ihn vor, und Sie können ihn auf jeder Rechnung ändern.

## Wenn etwas nicht klappt

| Meldung | Was Sie tun können |
| --- | --- |
| **Der Steuerschlüssel … gilt am Belegdatum nicht. Wählen Sie einen anderen Schlüssel oder ändern Sie das Datum.** | Sehen Sie sich **Gültig ab** und **Gültig bis** des Schlüssels an. |
| **Belege verwenden den Steuerschlüssel …. Beenden Sie ihn zum Stichtag und legen Sie einen neuen an.** | Gehen Sie vor wie unter [Einen Steuersatz ändern](#einen-steuersatz-ändern). |
| **Die Kleinunternehmerregelung ist aktiv. Verwenden Sie auf Verkaufsbelegen 0 Prozent.** | Setzen Sie den Satz auf 0 oder schalten Sie die Regelung aus. |
| **Beginnen Sie am ersten Tag eines Monats. Für Leistungen ab diesem Tag darf es noch keine Rechnung geben.** | Wählen Sie einen späteren Monat. |
