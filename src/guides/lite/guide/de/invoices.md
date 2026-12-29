# Eine Rechnung schreiben und korrigieren

In Ihrem eigenen Unternehmen bekommt eine Rechnung die nächste Nummer aus Ihrem eigenen Nummernkreis, zum Beispiel `RE-0001`, und Sie können sie Ihrem Kunden schicken. In einem Übungsunternehmen und im Beispielunternehmen beginnt die Nummer mit `TEST-INV`, und auf dem Bildschirm steht **Testbuch · Nummern mit TEST**. *Schicken Sie keine Rechnung mit `TEST-`Nummer an einen Kunden.*

Bilder und Schritte stammen aus einem Übungsunternehmen. In Ihrem eigenen Unternehmen heißen zwei Schaltflächen anders: **Rechnung ausstellen** und **Buchung bestätigen**.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde.

Eine Rechnung entsteht in zwei Schritten. Ein *Entwurf* ist noch frei: Sie können ihn ändern oder liegen lassen. Beim *Ausstellen* bekommt die Rechnung ihre Nummer und kommt in Ihre Bücher. Danach können Sie sie nicht mehr ändern, sondern nur mit einem weiteren Dokument korrigieren. Bücher werden so geführt, damit niemand sie unbemerkt ändern kann.

## Ihre erste echte Rechnung vorbereiten

1. Geben Sie unter **Einstellungen → Firmendesign** Ihren Namen, Ihre Adresse und Ihre Steuernummer oder USt-IdNr. ein. In Deutschland geben Sie dort auch Ansprechperson, Telefon, E-Mail und IBAN ein, weil die [E-Rechnung](e-invoices.md) sie braucht.
2. Öffnen Sie **Einstellungen → Länderstand**. Unter **Nächste Nummer** steht die Nummer, die die nächste Rechnung bekommt. Bis zur ersten Rechnung können Sie die Nummernkreise ändern.
3. Geben Sie beim Kunden die vollständige Adresse ein.
4. Stellen Sie eine Rechnung aus, speichern Sie das PDF und lesen Sie jede Zeile. Fragen Sie Ihre Steuerberatung, ob etwas fehlt, bevor Sie die Rechnung verschicken.

Wenn Sie nach dem Ausstellen einen Fehler finden, [stornieren Sie die Rechnung](#die-ganze-rechnung-stornieren). Die App löscht keine Nummer und vergibt keine zweimal.

## Einen Rechnungsentwurf anlegen

Es gibt zwei Wege.

*Aus einem Auftrag.* Öffnen Sie den Auftrag und klicken Sie auf **Rechnung entwerfen**. Alle Positionen stammen aus dem angenommenen [Angebot](quotes.md).

*Ohne Angebot.*

1. Öffnen Sie **Umsatz → Rechnungen** und klicken Sie auf **Neue Rechnung**.
2. Wählen Sie unter **Kunde**, für wen die Rechnung ist.
3. Fügen Sie die Positionen mit **Aus Verzeichnis** oder **Zeile hinzufügen** hinzu, wie in einem Angebot.
4. Prüfen Sie die Steuer in jeder Position und klicken Sie dann auf **Speichern**.

Wenn die App Sie nicht ohne Angebot beginnen lässt, verlangt Ihr [Arbeitsablauf](document-setup.md#festlegen-welche-schritte-ein-dokument-durchlaufen-muss) eines.

## Die Testrechnung ausstellen

1. Öffnen Sie den Entwurf und prüfen Sie jede Position. Das ist die letzte Gelegenheit für **Bearbeiten**.
2. Klicken Sie auf **Testrechnung ausstellen**.
3. Prüfen Sie das **Rechnungsdatum**.
4. Lassen Sie **Art der Rechnung**, wie es ist, wenn die Arbeit erledigt ist.
5. Geben Sie unter **Leistung erbracht** den Tag ein, an dem Sie mit der Arbeit fertig waren.
6. Prüfen Sie das Datum unter **Fällig am**. Es ergibt sich aus dem Zahlungsziel des Kunden.
7. Geben Sie eine **Referenz** ein, zum Beispiel Ihre Auftragsnummer `JOB-004`.
8. Klicken Sie auf **Buchung prüfen**.

![Die Buchung vor der Bestätigung: Kunde, Datumsangaben, drei Konten und die Summe](images/invoice-review.png)

Jetzt sehen Sie, was in Ihre Bücher kommt. *Soll* und *Haben* sind die beiden Seiten jeder Buchung, und ihre Summen sind immer gleich. Im Beispiel schuldet der Kunde 1.558,90 €. Davon sind 1.310,00 € Ihr Erlös und 248,90 € Steuer.

9. Wenn Kunde, Datumsangaben und Summe stimmen, klicken Sie auf **Testbuchung bestätigen**. Wenn nicht, klicken Sie auf **Bearbeiten**.

Die Rechnung hat jetzt ihre Nummer, zum Beispiel `TEST-INV-00001`. Die App erstellt das PDF von selbst. Sie finden es unter **PDF-Verlauf**.

Die Datumsangaben müssen zusammenpassen. Das Rechnungsdatum darf nicht vor dem Datum des Entwurfs oder der letzten Rechnung liegen, und der Tag der Fälligkeit nicht vor dem Rechnungsdatum. Sonst sehen Sie die englische Meldung *Check completion, issue and due dates.*

Wenn Sie Geld verlangen, bevor Sie die Arbeit machen, wählen Sie unter **Art der Rechnung** die *Anzahlungsrechnung*. Die Schlussrechnung zieht den Betrag dann ab.

## Festhalten, wie Sie die Rechnung übergeben haben

Die App verschickt nichts. Wenn Sie jemandem das PDF gegeben haben, können Sie das festhalten.

1. Klicken Sie im **PDF-Verlauf** unter der Rechnung auf **Übergabe erfassen**.
2. Wählen Sie das Datum und den Weg, zum Beispiel E-Mail.
3. Klicken Sie auf **Übergabe speichern**.

## Geld vom Kunden erfassen

1. Öffnen Sie die Rechnung über **Umsatz → Rechnungen**.
2. Klicken Sie auf **Zahlung erfassen**.
3. Prüfen Sie das **Datum** und geben Sie eine **Referenz** ein, zum Beispiel den Text auf Ihrem Kontoauszug.
4. Wählen Sie das **Konto**: Bank oder Kasse.
5. Prüfen Sie den **Bruttobetrag**. Dort steht schon der offene Betrag. *Brutto* heißt mit Steuer.
6. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

**Offen** zeigt, was der Kunde noch schuldet. Steht dort null, ist die Rechnung beglichen.

![Eine ausgestellte Testrechnung nach einem Zahlungseingang von 1.000 Euro, mit dem offenen Betrag und den Schaltflächen für Korrekturen](images/invoice-open.png)

### Der Kunde zahlt nur einen Teil

Geben Sie den Betrag ein, den Sie bekommen haben. Im Beispiel zahlt Lindenhof Bakery 1.000,00 €, und 558,90 € bleiben offen. Erfassen Sie den Rest auf dieselbe Weise, wenn er eingeht.

### Der Kunde zahlt zu viel

Geben Sie den ganzen Betrag ein, den Sie bekommen haben. Was zu viel ist, wird zum **Kundenguthaben**. Das ist Geld, das Sie dem Kunden schulden. Danach:

- klicken Sie auf **Erstattung**, wenn Sie es zurückzahlen, oder
- klicken Sie auf **Guthaben verrechnen**, um es für eine andere offene Rechnung desselben Kunden zu verwenden.

Wenn eine Zahlung teils bar und teils über die Bank kommt, setzen Sie das Häkchen bei **Zahlung aufteilen**.

Erfassen Sie dieselbe Zahlung nicht noch einmal, wenn Sie [Ihren Kontoauszug importieren](bank.md). Dort ordnen Sie sie nur zu.

## Einen Fehler korrigieren

Klären Sie zuerst, was falsch ist.

| Was passiert ist | Was Sie tun können |
| --- | --- |
| Der Entwurf ist falsch | Klicken Sie auf **Bearbeiten**. Noch ist nichts gebucht. |
| Die ganze Rechnung ist falsch, zum Beispiel der falsche Kunde | [Stornieren Sie sie](#die-ganze-rechnung-stornieren) und stellen Sie eine neue aus. |
| Preis oder Menge sind zu hoch, oder Sie geben Geld zurück | [Schreiben Sie eine Gutschrift](#eine-gutschrift-schreiben). |
| Sie haben zu wenig berechnet | Schreiben Sie eine zweite Rechnung über die Differenz. |
| Ein Zahlungseingang hat den falschen Betrag oder gehört zu einer anderen Rechnung | [Stornieren Sie den Zahlungseingang](#einen-zahlungseingang-stornieren). |

Sie löschen nie etwas. Die Korrektur steht neben dem Fehler, damit alle später sehen können, was passiert ist.

### Die ganze Rechnung stornieren

1. Öffnen Sie die Rechnung und klicken Sie auf **Rechnung stornieren**.
2. Geben Sie eine **Referenz** und einen **Grund** ein, zum Beispiel `Wrong customer`.
3. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Die App erstellt eine Stornorechnung mit eigener Nummer und eigenem PDF. Die alte Rechnung bleibt in der Liste, ohne offenen Betrag.

Um sie neu zu schreiben, klicken Sie auf **Als neuen Entwurf ausstellen**. Sie bekommen einen neuen Entwurf mit denselben Positionen. Klicken Sie auf **Bearbeiten**, korrigieren Sie ihn und stellen Sie ihn aus.

Eine Rechnung, zu der es schon eine Gutschrift gibt, können Sie nicht stornieren. Schreiben Sie stattdessen eine Gutschrift über den Rest. Wenn der Kunde schon bezahlt hat, wird das Geld zum **Kundenguthaben**. Zahlen Sie es mit **Erstattung** zurück, oder verwenden Sie es mit **Guthaben verrechnen** für die neue Rechnung.

### Eine Gutschrift schreiben

Eine Gutschrift verringert eine Position einer Rechnung.

1. Öffnen Sie die Rechnung und klicken Sie auf **Gutschrift**.
2. Wählen Sie die **Ursprungsposition**.
3. Geben Sie eine **Referenz** und den **Grund** ein.
4. Geben Sie den **Bruttobetrag** ein, den Sie abziehen, also mit Steuer. Für 95,00 € netto und 19 % Steuer geben Sie `113,05` ein.
5. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Die App verringert die Steuer um den passenden Teil und erstellt ein PDF mit einer Nummer wie `TEST-CN-00001`. Wiederholen Sie die Schritte für eine weitere Position. Wenn der Kunde schon alles bezahlt hat, wird der Betrag zum Kundenguthaben.

### Einen Zahlungseingang stornieren

1. Öffnen Sie die Rechnung und klicken Sie auf **Zahlung stornieren**.
2. Wählen Sie den Zahlungseingang und geben Sie eine **Referenz** ein.
3. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Der Betrag ist wieder offen. Erfassen Sie den Zahlungseingang jetzt richtig.

Sie können nur die neueste Buchung einer Rechnung stornieren. Wenn Sie nach dem Zahlungseingang eine Gutschrift geschrieben haben, ist die Schaltfläche **Zahlung stornieren** nicht mehr da.

## Nächster Schritt

- [Sehen Sie, wer Ihnen Geld schuldet](reminders.md).
- [Gleichen Sie die Zahlung mit Ihrem Kontoauszug ab](bank.md).
