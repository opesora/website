# Kunden und Lieferanten verwalten

Jedes Angebot und jede Rechnung braucht einen Kunden, jede Eingangsrechnung einen Lieferanten. Geben Sie jeden nur einmal ein. Danach trägt die App Anschrift, Sprache und Zahlungsziel für Sie ein.

Die Beispiele in diesem Teil stammen von Studio Atlas, einem Unternehmen, das mit [Beispieldaten](create-business.md#schritt-2-wählen-sie-wie-sie-beginnen) angelegt wurde. Es hat die Kunden Lindenhof Bakery, Northlight Studio und Atlas Cycles sowie die Lieferanten Cloudhaus Hosting und Paper & Co. Verwenden Sie erfundene Namen wie diese, nicht Ihre echten Kunden.

## Einen Kunden anlegen

1. Öffnen Sie **Verzeichnis → Kunden** und klicken Sie auf **Neu**.
2. Geben Sie einen **Code** ein, zum Beispiel `C-010`. Das ist Ihr Kurzname für den Kunden. Sie können ihn später nicht ändern.
3. Füllen Sie das Feld **Name** aus, zum Beispiel `Muster Beratung`.
4. Wählen Sie die **Dokumentsprache**. Neue Angebote und Rechnungen für diesen Kunden beginnen in dieser Sprache.
5. Öffnen Sie **Anschrift** und tragen Sie Straße, Postleitzahl, Ort und Land ein.
6. Öffnen Sie **Konditionen und Referenzen** und geben Sie das **Zahlungsziel in Tagen** ein, zum Beispiel `14`. Daraus berechnet die App, wann eine Rechnung fällig ist.
7. Klicken Sie auf **Speichern**.

![Das Formular eines Kunden mit Code, Name, Dokumentsprache und Anschrift](images/customer-form.png)

Sie sind wieder in der Liste. Der neue Kunde steht jetzt dort und im Feld **Kunde** jedes neuen Dokuments.

Pflicht sind nur Code und Name. Den Rest können Sie später ergänzen. Die anderen Abschnitte sind:

| Abschnitt | Wofür er da ist |
| --- | --- |
| **Kontakte** | Die Personen, mit denen Sie sprechen, bis zu zehn. |
| **Steuer und Register** | USt-IdNr., Steuernummer und Registernummer. **Übliche steuerliche Behandlung** trägt den Steuerschlüssel in neue Positionen für diesen Kunden ein. |
| **Bankverbindung** | Das Bankkonto des Kunden oder Lieferanten. |
| **Konditionen und Referenzen** | Zahlungsziel, Ihre Referenz und was eine E-Rechnung braucht. Setzen Sie das Häkchen bei **Privatkunde (Verbraucher)**, wenn eine Person nicht für ein Unternehmen kauft. |

Was Sie unter **Details** schreiben, steht auf Dokumenten unter der Anschrift. Verwenden Sie das Feld nicht für private Notizen.

## Einen Lieferanten anlegen

Öffnen Sie **Verzeichnis → Lieferanten**, klicken Sie auf **Neu** und füllen Sie dasselbe Formular aus.

Wenn ein Kunde Ihnen auch etwas verkauft, geben Sie den Namen nicht zweimal ein:

1. Klicken Sie in der Zeile des Kunden auf **Bearbeiten**.
2. Klicken Sie auf **Zusätzlich anlegen als** Lieferant.

Beide Einträge haben jetzt denselben Namen und dieselbe Anschrift. Ändern Sie die Anschrift in einem davon, ändert sie sich auch im anderen. Bankverbindung, Zahlungsziel und das Häkchen für das Archiv bleiben getrennt.

## Einen Eintrag ändern

1. Öffnen Sie die Liste und klicken Sie in der Zeile des Kunden oder Lieferanten auf **Bearbeiten**.
2. Ändern Sie, was nötig ist, und klicken Sie auf **Speichern**.

Die Änderung gilt für neue Dokumente. PDFs, die Sie schon erstellt haben, bleiben, wie sie sind.

Unten im Eintrag sehen Sie die zugehörigen Dokumente und offenen Beträge. Als Inhaber können Sie dort auch den **Versionsverlauf** öffnen und sehen, was sich geändert hat.

## Einen Kunden oder Lieferanten nicht mehr verwenden

Einen Eintrag können Sie nicht löschen, denn alte Dokumente brauchen ihn. Archivieren Sie ihn stattdessen:

1. Klicken Sie in der Zeile des Eintrags auf **Bearbeiten**.
2. Setzen Sie unter **Konditionen und Referenzen** das Häkchen bei **Archiviert: in neuen Belegen ausblenden**.
3. Klicken Sie auf **Speichern**.

Der Name erscheint in neuen Dokumenten nicht mehr zur Auswahl. Alte Dokumente ändern sich nicht. Entfernen Sie das Häkchen, um den Eintrag wieder zu verwenden.

## Eine Liste importieren

Das ist praktisch, wenn Sie Ihre Kunden in Excel oder in einem anderen Programm haben.

1. Öffnen Sie **Verzeichnis → Kunden** und klicken Sie auf **Importieren**.
2. Speichern Sie die Beispieldatei (CSV oder XLSX) und öffnen Sie sie in Excel. Sie zeigt die Spalten, die die App kennt. Nur Code und Name müssen ausgefüllt sein.
3. Tragen Sie Ihre Zeilen ein und speichern Sie die Datei.
4. Wählen Sie Ihre Datei in der App. Prüfen Sie bei einer CSV-Datei, ob das Trennzeichen zu Ihrem Programm passt: Komma oder Semikolon.
5. Wenn Ihre Überschriften anders heißen, wählen Sie für jedes Feld die passende Spalte.
6. Klicken Sie auf **Vorschau**. Die App zeigt, wie viele Zeilen neu, geändert, unverändert oder ungültig sind. Noch ist nichts gespeichert.
7. Wenn die Zahlen stimmen, klicken Sie auf **Übernehmen**.

*Eine einzige falsche Zeile stoppt die ganze Datei.* Die Fehlerliste zeigt die Zeile, die Spalte und den Grund. Korrigieren Sie die Datei und wählen Sie sie erneut.

Um Kunden zu ändern, die schon in der App sind, setzen Sie das Häkchen bei **Änderungen per ID zulassen** und klicken Sie noch einmal auf **Vorschau**. Die App findet die Kunden über ihren Code.

## Die Liste als Datei speichern

Klicken Sie über der Liste auf CSV oder XLSX. Die Datei enthält die Zeilen, die Sie gerade sehen. Stellen Sie deshalb zuerst Suche und Filter ein. Mit **Spalten** wählen Sie, was die Liste zeigt, und mit **Filter speichern** behalten Sie eine Ansicht, die Sie oft brauchen.

## Wenn etwas nicht klappt

| Sie sehen | Was Sie tun können |
| --- | --- |
| *Ungültiger Wert für Feld name.* | Der Name fehlt. Geben Sie ihn ein. |
| *Prüfen Sie die USt-IdNr. Eine deutsche Nummer besteht aus DE und neun Ziffern.* | Vergleichen Sie die Nummer mit einem Brief oder der Website des Kunden. Die App prüft nur die Form der Nummer, nicht, ob es sie wirklich gibt. |
| *Prüfen Sie die IBAN. Die Prüfziffern stimmen nicht.* | Ein Zeichen fehlt oder ist falsch. Geben Sie die IBAN noch einmal ein. |
| *Ein Datensatzcode kommt mehrfach vor.* | Ein anderer Eintrag hat diesen Code schon. Wählen Sie einen neuen. |
| **Seite verlassen?** | Sie haben noch nicht gespeichert. Klicken Sie auf **Hier bleiben** und speichern Sie, oder klicken Sie auf **Änderungen verwerfen**. |

## Nächster Schritt

Erfassen Sie, [was Sie verkaufen](items.md), und [schreiben Sie dann ein Angebot](quotes.md).
