# Von WordPress umziehen

Lassen Sie WordPress während des Tests weiterlaufen. Sie brauchen Zugriff auf beide Verwaltungsbereiche.

## 1. Inhalte exportieren

Exportieren Sie in WordPress unter Werkzeuge → Daten exportieren alle Inhalte als XML. Bewahren Sie die Datei vertraulich auf. [Installieren Sie Press](install.md) für den Test auf einer leeren Website oder [sichern Sie vorher Ihre Daten](backups.md).

## 2. Import vorab prüfen

Öffnen Sie **Werkzeuge** → **Importieren**. Wählen Sie unter **WordPress-XML-Export** die Datei und klicken Sie auf **Testlauf starten**. Vergleichen Sie die Zahlen unter **Testlaufbericht** mit dem Original. Speichern Sie den Bericht mit **Bericht herunterladen**. Prüfen Sie alle Hinweise. Vorgeschlagene Weiterleitungen müssen Sie später testen.

![WordPress-Testlauf ohne Freigabe eines externen Medienservers](images/wordpress-review.png)

## 3. Importieren und vergleichen

1. Lassen Sie **Zugelassener HTTPS-Hostname für Medien** für den Test leer. Press lädt dann keine externen Medien herunter. Lesen Sie vor dem Umzug die [Hinweise zu Medien](../../de/import.md).
2. Wählen Sie einmal **Geprüften Import ausführen**. Warten Sie auf das Ergebnis und prüfen Sie über **Importergebnisse herunterladen**, was übersprungen wurde.
3. Wählen Sie mit derselben Datei **Importierte Inhalte prüfen**. Vergleichen Sie die Zahlen für Beiträge und Seiten.
4. Prüfen Sie unter **Beiträge** und **Seiten** bekannte Titel. Testen Sie alte Pfade wie `/?p=40` in einem privaten Fenster auf der neuen Website. Kontrollieren Sie Bilder und Links. [Fehlende Weiterleitungen einrichten](sharing.md#2-alte-adressen-weiterleiten).

## 4. Vertraute Aufgaben finden

| In WordPress | In Press |
| --- | --- |
| Beiträge → Beitrag hinzufügen | **Beiträge** → **Neu hinzufügen** |
| Seiten → Seite hinzufügen | **Seiten** → **Neu hinzufügen** |
| Medien → Bibliothek | **Medien** |
| Beiträge → Kategorien | **Kategorien** |
| Beiträge → Tags | **Schlagwörter** |
| Kommentare | **Kommentare** |
| Aussehen → Themen | **Design** |
| Aussehen → Menüs | **Design** → **Menüs** |
| Benutzer → Alle Benutzer | **Benutzer** |
| Einstellungen → Allgemein | **Einstellungen** → **Allgemein** |

Beenden Sie vor dem Umzug die Bearbeitung in WordPress. Importieren Sie den letzten Export auf einer leeren Zielwebsite. Press kann bereits importierte IDs überspringen.

Weiter zur [Veröffentlichung](go-live.md).
