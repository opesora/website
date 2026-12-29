# Projekte, Aufgaben und Zeiten planen

Ein Projekt sammelt alles zu einer Arbeit an einem Ort: die Aufgaben, die Stunden, die Kosten und die Rechnungen. Es zeigt Ihnen, welche Arbeit Sie noch nicht abgerechnet haben.

Sie sehen **Projekte** nicht im Menü? Es ist ein Modul. [Blenden Sie es zuerst im Menü ein](find-your-way.md#nur-anzeigen-was-sie-brauchen).

## Ein Projekt anlegen

Studio Atlas baut eine neue Website für Lindenhof Bakery.

1. Öffnen Sie **Projekte → Projekte** und klicken Sie auf **Neues Projekt**.
2. Geben Sie einen **Code** ein, zum Beispiel `WEB`, und im Feld **Name** eine Bezeichnung, zum Beispiel `New website`. Den Code können Sie später nicht ändern.
3. Wählen Sie unter **Kunde**, für wen Sie arbeiten. Für Arbeit im eigenen Unternehmen lassen Sie **Internes Projekt** stehen.
4. Setzen Sie den **Status** auf **Aktiv**.
5. Geben Sie die **Budgetstunden** ein, zum Beispiel `40`. Das ist die Zeit, die Sie einplanen.
6. Wählen Sie unter **Abrechnung** die Möglichkeit **Nach Aufwand**, wenn der Kunde jede Stunde bezahlt, oder **Festpreis**, wenn Sie einen Preis vereinbart haben.
7. Geben Sie den **Nettosatz · EUR/h** ein, zum Beispiel `95`.
8. Klicken Sie auf **Speichern**.

Die Seite des Projekts öffnet sich. Alle Zahlen stehen noch auf null.

![Die Seite eines Projekts mit geplanten, erfassten und nicht abgerechneten Stunden und dem Budget](images/project.png)

## Die Aufgaben planen

1. Klicken Sie auf **Aufgabe hinzufügen**.
2. Geben Sie den **Aufgabentitel** ein, zum Beispiel `Design`.
3. Wenn Sie möchten, ergänzen Sie die Person unter **Zuständig**, das Datum unter **Fällig** und den Aufwand unter **Geschätzte Stunden**.
4. Klicken Sie auf **Speichern**.

Wechseln Sie zwischen **Liste** und **Tafel**. Auf der Tafel ziehen Sie eine Aufgabe nach **In Arbeit** oder **Erledigt**, oder Sie verwenden ihre Pfeilschaltfläche.

Unter **Projekte → Meine Aufgaben** sehen Sie die offenen Aufgaben aller Projekte, nach Datum geordnet.

## Ihre Stunden aufschreiben

Zeit gehört immer zu einer Person. Wenn Sie allein arbeiten und niemanden unter [Personal](people.md) angelegt haben, heißt die Schaltfläche **Eigene Zeit erfassen**. Geben Sie einmal Ihren Namen ein.

1. Klicken Sie auf der Seite des Projekts auf **Zeit erfassen**.
2. Prüfen Sie das **Datum** und die **Person**.
3. Schreiben Sie unter **Arbeitsreferenz**, was getan wurde, zum Beispiel `Design draft`.
4. Wählen Sie die **Aufgabe**.
5. Geben Sie die **Stunden** ein. Wenn der Kunde nicht alle bezahlt, tragen Sie unter **Abrechenbare Stunden** eine kleinere Zahl ein.
6. Klicken Sie auf **Speichern**.

Die Stunden erscheinen unter **Nicht abgerechnet**, und **Budgetstunden verbraucht** zeigt, wie viel Ihres Plans aufgebraucht ist.

*Diese Lohndaten sind gesperrt* bedeutet, dass der Monat dieses Datums unter [Personal](people.md#den-monat-für-die-löhne-vorbereiten) schon abgeschlossen ist. Wählen Sie ein anderes Datum.

## Kosten sammeln

Wenn Projekte eingeschaltet sind, hat eine neue Eingangsrechnung oder eine [bezahlte Ausgabe](bills.md) ein Feld **Projekt**. Wählen Sie dort das Projekt. Die Kosten zählen dann zum Projekt, und Sie können sie dem Kunden berechnen.

## Die Arbeit abrechnen

1. Klicken Sie auf der Seite des Projekts auf **Offene Leistungen abrechnen**.
2. Setzen Sie ein Häkchen bei allem, was auf die Rechnung gehört. Stunden sind schon angekreuzt, Kosten nicht.
3. Wählen Sie unter **Rechnungspositionen** eine Position je Aufgabe oder eine Position je Zeiteintrag.
4. Prüfen Sie den **Steuerschlüssel**.
5. Klicken Sie auf **Entwurf prüfen** und prüfen Sie die Summe.
6. Klicken Sie auf **Entwurf anlegen**.

Sie haben jetzt einen normalen Rechnungsentwurf. [Stellen Sie ihn wie gewohnt aus](invoices.md#die-testrechnung-ausstellen). Die Namen Ihrer Beschäftigten und die Arbeitsreferenzen erscheinen nicht darauf.

Wenn Sie es sich vor dem Ausstellen anders überlegen, gehen Sie zum Projekt und klicken Sie auf **Entwurf verwerfen**. Die Stunden stehen wieder unter **Nicht abgerechnet**. Wenn Sie später die ganze Rechnung gutgeschrieben haben, klicken Sie auf **Leistungen erneut abrechnen**.

Bei einem Festpreis kennzeichnen Sie eine Aufgabe als **Meilenstein** und geben einen Betrag ein. Wenn Sie die Aufgabe auf **Erledigt** setzen, können Sie den Meilenstein auf dieselbe Weise abrechnen.

## Sehen, ob sich das Projekt lohnt

| Zahl | Bedeutung |
| --- | --- |
| **Netto berechnet** | Was Sie in Rechnung gestellt haben, ohne Steuer. |
| **Kosten** | Eingangsrechnungen und Auslagen des Projekts. |
| **Marge vor Personalkosten** | Das Erste minus das Zweite. Ihre Arbeitszeit ist nicht enthalten. |

Um die Arbeitszeit einzubeziehen, öffnen Sie **Projekte → Projekte**, dann **Kosten einer Stunde**, und geben Sie ein, was eine Stunde jeder Person Sie kostet. Das sieht nur der Inhaber.

## Ein Projekt beenden

Klicken Sie auf **Projekt bearbeiten** und setzen Sie den **Status** auf **Abgeschlossen**. Um das Projekt aus den Listen auszublenden, setzen Sie das Häkchen bei **Archiviert: in Listen und neuen Einträgen ausblenden**. Löschen können Sie ein Projekt nicht.
