# Einen Kontoauszug importieren und Zahlungen abgleichen

Ihre Bank sagt, was mit Ihrem Geld wirklich passiert ist. Ihre Bücher sagen, was Sie erfasst haben. In diesem Kapitel vergleichen Sie beides. Wenn jede Zeile der Bank ein Gegenstück in Ihren Büchern hat, fehlt nichts.

Die App verbindet sich nicht mit Ihrer Bank. Sie speichern bei Ihrer Bank eine Datei und importieren sie hier.

Keine Steuerberatung hat diese Funktion geprüft. Die App sendet nichts an eine Behörde. Verwenden Sie einen erfundenen Kontoauszug, nicht Ihren echten.

## So funktioniert es

1. Sie erfassen einen Zahlungseingang in einer [Rechnung](invoices.md#geld-vom-kunden-erfassen) oder eine Zahlung in einer [Eingangsrechnung](bills.md#eine-zahlung-erfassen).
2. Sie importieren den Kontoauszug.
3. Sie *gleichen beides ab*: Sie sagen der App, dass diese Zeile und jener Eintrag dieselbe Zahlung sind.

Beim Abgleichen wird die Zahlung nicht noch einmal gebucht. Sie wird nur bestätigt.

## Die Datei vorbereiten

Die App liest CSV- und Excel-Dateien mit vier Spalten:

| Spalte | Beispiel | Bedeutung |
| --- | --- | --- |
| `id` | `B-1` | Eine Nummer, die in jeder Zeile anders ist. |
| `date` | `2026-12-28` | Jahr, Monat, Tag. |
| `reference` | `Lindenhof BANK-101` | Der Text der Zahlung. |
| `amount` | `1000.00` | Geld, das Sie bekommen haben. Geld, das Sie gezahlt haben, hat ein Minus: `-119.00`. |

1. Öffnen Sie **Finanzen → Importieren**.
2. Klicken Sie neben **Vorlage herunterladen** auf CSV oder XLSX und öffnen Sie die gespeicherte Datei in Excel.
3. Kopieren Sie die Zeilen aus Ihrer Bankdatei hinein und speichern Sie.

Bei Ihrer Bank heißen die Spalten vielleicht anders. Das macht nichts. Sie können sie im nächsten Schritt zuordnen. Die Datumsangaben müssen aber die Form des Beispiels haben, Beträge dürfen kein Tausendertrennzeichen enthalten (`1000.00`, nicht `1,000.00`), und jede Zeile braucht eine eigene `id`. Wenn Ihre Bank keine solche Nummer liefert, schreiben Sie selbst eine.

## Die Datei importieren

1. Öffnen Sie **Finanzen → Importieren**. Im Feld **Importieren** sollte **Kontoauszug** stehen.
2. Wählen Sie bei einer CSV-Datei, ob die Spalten durch Komma oder Semikolon getrennt sind.
3. Wählen Sie Ihre Datei.
4. Wenn die App **Spalten zuordnen** zeigt, wählen Sie für jedes Feld die passende Spalte Ihrer Datei.
5. Klicken Sie auf **Buchung prüfen**. Sie sehen alle Zeilen, die Zahl der neuen Zeilen und die Summe.
6. Wenn alles stimmt, klicken Sie auf **Testbuchung bestätigen**.

Die App öffnet jetzt **Zahlungen abgleichen**.

Sie dürfen eine Datei importieren, die sich mit der letzten überschneidet. Zeilen mit einer bekannten `id` werden nicht noch einmal aufgenommen. Verwenden Sie deshalb nie dieselbe `id` für zwei verschiedene Zahlungen.

## Die Zeilen abgleichen

Öffnen Sie **Finanzen → Zahlungen abgleichen**. Die Zeilen der Bank stehen unter **Kontoauszug**. Was Sie erfasst haben, steht unter **Bankbuchungen**.

1. Setzen Sie bei einer Zeile unter **Kontoauszug** ein Häkchen.
2. Setzen Sie unter **Bankbuchungen** ein Häkchen beim passenden Eintrag.
3. Sehen Sie auf **Differenz**. Dort sollte null stehen.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

![Eine Bankzeile und ein erfasster Zahlungseingang, beide angekreuzt, ohne Differenz](images/bank-match.png)

Beide verschwinden aus der Liste. Die Zeile **Nicht zugeordnet** zeigt, wie viele Zeilen und Einträge noch warten.

Sie können zu einer Zeile mehrere Einträge ankreuzen. Das hilft, wenn ein Kunde zwei Rechnungen mit einer Überweisung bezahlt hat.

### Die Beträge sind nicht gleich

Manchmal behält die Bank eine Gebühr ein. Der Kunde hat 570,00 € gezahlt, aber bei Ihnen sind 568,50 € angekommen.

1. Setzen Sie wie zuvor beide Häkchen. **Differenz** zeigt -1,50 €.
2. Wählen Sie **Bankgebühr** statt **Nur zuordnen**.
3. Klicken Sie auf **Buchung prüfen**. Sie sehen, dass die App die 1,50 € als Kosten buchen wird.
4. Klicken Sie auf **Testbuchung bestätigen**.

Wählen Sie **Bargeldtransfer**, wenn die Zeile Bargeld ist, das Sie zur Bank gebracht oder dort abgehoben haben. In diesem Fall kreuzen Sie nur die Bankzeile an. Wenn Sie den Vorgang schon mit [Geld umbuchen](#geld-zwischen-ihren-eigenen-konten-verschieben) erfasst haben, kreuzen Sie stattdessen diesen Eintrag an und wählen **Nur zuordnen**.

Wenn die Differenz einen anderen Grund hat, gleichen Sie nicht ab. Suchen Sie zuerst den Fehler. Vielleicht ist der Betrag im Zahlungseingang falsch. Dann [stornieren Sie den Zahlungseingang](invoices.md#einen-zahlungseingang-stornieren) und erfassen ihn neu.

### Eine Bankzeile hat kein Gegenstück

Sie haben vergessen, etwas zu erfassen. Lassen Sie die Zeile stehen und machen Sie zuerst dies:

- Bei Geld von einem Kunden öffnen Sie die Rechnung und klicken auf **Zahlung erfassen**.
- Bei einer Eingangsrechnung, die Sie bezahlt haben, öffnen Sie die Rechnung und klicken auf **Zahlung buchen**.
- Bei einer Zahlung ohne Rechnung in der App verwenden Sie **Bezahlte Ausgabe**. Wählen Sie **Bank** als Konto.

Kommen Sie dann zurück und gleichen Sie ab.

### Sie haben die falschen Zeilen abgeglichen

1. Suchen Sie die Zuordnung unten auf der Seite unter **Buchungen**.
2. Klicken Sie auf **Zuordnung aufheben**.
3. Klicken Sie auf **Testbuchung bestätigen**.

Beide sind wieder offen. Wenn dabei eine Bankgebühr gebucht wurde, nimmt die App auch diese zurück.

## Ein weiteres Bankkonto oder eine Karte hinzufügen

Ein Bankkonto und eine Kasse sind von Anfang an da. Als Inhaber können Sie weitere hinzufügen:

1. Öffnen Sie **Finanzen → Geldkonten** und klicken Sie auf **Konto hinzufügen**.
2. Füllen Sie die Felder **Name** und **Kürzel** aus.
3. Wählen Sie die **Art**. Nehmen Sie **Karten- oder Anbieterverrechnung** für Geld, das ein Kartenanbieter für Sie einzieht und später auszahlt.
4. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Sie können das neue Konto wählen, wenn Sie einen Zahlungseingang oder eine Zahlung erfassen.

## Geld zwischen Ihren eigenen Konten verschieben

Zum Beispiel bringen Sie 50 € aus der Kasse zur Bank.

1. Öffnen Sie **Finanzen → Geldkonten** und klicken Sie auf **Geld umbuchen**.
2. Wählen Sie **Von** und **Nach** und geben Sie den Betrag und eine **Referenz** ein.
3. Klicken Sie auf **Buchung prüfen** und dann auf **Testbuchung bestätigen**.

Wenn etwas falsch war, klicken Sie in der Liste darunter auf **Umbuchung stornieren**.

Auf derselben Seite erfassen Sie eine Umsatzsteuerzahlung an das Finanzamt. Wenn Ihr Unternehmen nur einen Inhaber hat, erfassen Sie dort auch das private Geld, das Sie entnehmen oder einlegen.

## Wenn etwas nicht klappt

| Sie sehen | Was Sie tun können |
| --- | --- |
| *CSV error* mit einer Zeilennummer | Wahrscheinlich haben Sie das falsche Trennzeichen gewählt. Wählen Sie das Semikolon statt des Kommas. |
| Eine Meldung, die mit *input contains invalid characters* endet | Ein Datum hat eine andere Form, zum Beispiel `28.12.2026`. Schreiben Sie es als `2026-12-28`. |
| *Jedem Feld eine eigene Spalte zuordnen.* | Sie haben dieselbe Spalte zweimal gewählt, oder ein Feld ist leer. |
| *Alle Auszugszeilen wurden bereits importiert.* | Sie haben diese Datei schon einmal importiert. Nichts hat sich geändert. |
| *Prüfen Sie Auszugszeilen und Zahlungen. Gleichen Sie gleiche Summen ab oder wählen Sie die passende Gebühr oder Umbuchung.* | Die Beträge sind verschieden. Sehen Sie auf **Differenz**. |

## Nächster Schritt

[Zählen Sie Ihr Bargeld](cash-count.md) und [schließen Sie dann den Monat ab](month-end.md).
