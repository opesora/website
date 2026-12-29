# Verwaltung von Press

## Mit Listen arbeiten

Einträge finden Sie unter **Beiträge**, **Seiten** oder in einer eigenen Inhaltsliste. Jede Listenseite hat ein eigenes Kontrollkästchen zum Auswählen aller Zeilen, und die Auswahl bleibt beim Blättern erhalten. **Alle passenden Einträge auswählen** wählt die Einträge der aktuellen Suche und Filter aus, die Sie bearbeiten dürfen. Wenn Sie einen Filter ändern, wird die Auswahl aufgehoben.

Mit **Mehrfachbearbeitung** ändern Sie Status oder Autor oder fügen Kategorien und Schlagwörter hinzu und entfernen sie. Für ausgewählte Einträge steht auch **In den Papierkorb** bereit. Press speichert bis zu 100 Einträge je Transaktion und listet einzelne Fehler auf, auch bei Einträgen, die nach der Auswahl bearbeitet wurden. Wählen Sie innerhalb von 15 Minuten im Hinweis **Rückgängig**, um die Änderung zurückzunehmen. Ein Teil lässt sich zurücknehmen, solange die gespeicherten Versionen seiner Einträge noch übereinstimmen.

Um später einen einzelnen Eintrag wiederherzustellen, wählen Sie **Papierkorb**, suchen nach dem Titel und wählen darunter **Als Entwurf wiederherstellen**. Prüfen Sie den Entwurf, bevor Sie ihn erneut veröffentlichen.

Mit **Schnellbearbeitung** ändern Sie Titel, URL-Kurzname, Status, Datum, Autor, Kategorien und Schlagwörter. Geben Sie das Veröffentlichungsdatum in der Zeitzone der Website ein. Veröffentlichte Einträge akzeptieren ein Datum in der Vergangenheit, geplante Einträge ein Datum in der Zukunft.

## Begriffe und Taxonomien

Öffnen Sie **Kategorien**, **Schlagwörter** oder **Taxonomien**. Eigene Taxonomien haben einen Schlüssel, einen Namen, eine Beschreibung und Schalter für übergeordnete Begriffe und öffentliche Archive. Unter **Einstellungen → Inhaltstypen** ordnen Sie eine eigene Taxonomie einem Inhaltstyp zu.

Bei einer hierarchischen Taxonomie wählen Sie beim Bearbeiten eines Begriffs den übergeordneten Begriff. Die Begriffsliste rückt untergeordnete Begriffe ein. Beim Löschen eines Begriffs gehen seine Zuordnungen und untergeordneten Begriffe an den übergeordneten Begriff über, falls es einen gibt. Auf der obersten Ebene wird der Begriff aus den Einträgen entfernt, und seine untergeordneten Begriffe rücken auf die oberste Ebene. Beim Zusammenführen werden die Einträge dem gewählten Begriff derselben Taxonomie zugeordnet. Frühere öffentliche Adressen eines Begriffs leiten zum Ersatzbegriff oder zur Beitragsübersicht weiter.

## Medien und Menüs

Unter **Medien** wechseln Sie zwischen Raster und Liste, suchen nach Dateinamen oder filtern nach Dateityp und UTC-Monat des Uploads. **Anhang** öffnet die nur nach Anmeldung sichtbare Detailseite mit Metadaten und dem Download der Originaldatei. Sie können mehrere Dateien auswählen und mit einer einzigen Bestätigung löschen. Press behält Dateien, die noch verwendet werden, und nennt die Verwendungsstellen, die der angemeldete Benutzer sehen darf.

Öffnen Sie unter **Design → Menüs** ein gespeichertes Menü und wählen Sie **Menü löschen**. Die Rückfrage nennt die zugewiesenen Bereiche. Mit der Bestätigung löschen Sie das Menü und heben seine Zuweisungen auf.

## Einstellungen: Schreiben

**Standardstatus für Beiträge** legt fest, mit welchem Status neue Beiträge beginnen. Wählen Sie **Entwurf** für Texte in Arbeit oder **Zur Prüfung**, wenn ein Redakteur Einreichungen prüfen soll. Ob jemand veröffentlichen darf, hängt weiterhin von der [Rolle](../guide/de/people.md) ab.

## Einstellungen: Lesen

Wählen Sie veröffentlichte Seiten für **Startseite**, **Beitragsseite** und **404-Seite**. Mit **Beiträge pro Seite** begrenzen Sie die Zahl der Einträge in einer Liste. Prüfen Sie nach dem Speichern die Startseite und eine nicht vorhandene Adresse in einem privaten Fenster.

## Einstellungen: Medien

**Maximale Upload-Größe (MiB)** akzeptiert Werte von 1 bis 32. Tragen Sie unter **Erlaubte Medientypen** MIME-Typen wie `image/png` durch Kommas getrennt ein. Siehe [Hilfe bei Upload-Problemen](../guide/de/problems.md#upload-fehlgeschlagen).

## Einstellungen: Permalinks

**Weiterleitungsstatus** steuert dauerhafte Weiterleitungen. Sowohl 301 als auch 308 stehen für einen dauerhaften Umzug. Für einzelne alte Pfade siehe [Weiterleitungen](../guide/de/sharing.md#2-alte-adressen-weiterleiten).

## Suche und Auffindbarkeit

Administratoren können in den Einstellungen [die Dateien für Suchdienste verwalten](../guide/de/sharing.md#4-dateien-für-suchdienste-verwalten). Migration 028 legt für jede Website die versionierte Einstellung `site.discovery` an. Bestehende Websites beginnen mit eingeschalteten Sitemaps, den ursprünglichen Crawler-Regeln und ausgeschalteter `llms.txt`. Eine Sicherung enthält die Einstellung zusammen mit der Datenbank der Website.

Die Suche nach empfohlenen Links findet den eingegebenen Titeltext wörtlich und unabhängig von Groß- und Kleinschreibung, auch auf Ukrainisch und Deutsch. Die Auswahl zeigt die ersten 30 Treffer nach Veröffentlichungsdatum. Schlägt eine Vorschau fehl, wiederholen Sie sie. Ihr Entwurf bleibt dabei erhalten.

Statische Exporte enthalten die eingeschalteten Dateien für Suchdienste in jeder Inhaltssprache. Der Export folgt empfohlenen Links auch dann, wenn Sitemaps ausgeschaltet sind. Erstellen Sie die statische Kopie neu, wenn Sie diese Einstellungen geändert haben.

Die Vorschau verwendet `POST /api/v1/discovery/preview`. Sie nimmt die vorgeschlagene Einstellung in `value`, optional eine Inhaltssprache in `language` und optional einen Titel in `search` entgegen. Sie speichert nie eine Änderung. Zum Speichern verwenden Sie den regulären Endpunkt für Einstellungen mit dem aktuellen ETag. Beides erfordert einen Administrator mit Zugriff auf die Einstellungsverwaltung.

Press bildet Links aus den aktuellen kanonischen Pfaden, dem konfigurierten öffentlichen Origin und dem Sprachpräfix. Die IDs empfohlener Links werden bei jeder Erstellung neu aufgelöst. Nicht verfügbare Links und leere Abschnitte erscheinen nicht in der öffentlichen Ausgabe. Wenn Sie Sitemaps ausschalten, sind auch ihre Teildateien nicht mehr direkt abrufbar. Der Editor für Crawler-Regeln akzeptiert Kommentare, User-agent, Allow und Disallow. Schreiben Sie nichts Vertrauliches in öffentliche Regeln, Beschreibungen und Überschriften.

## Inhaltstypen

Verwenden Sie einen eigenen Typ für Einträge mit gemeinsamer Struktur, zum Beispiel Veranstaltungen. Legen Sie **Name**, **Name im Plural** und **URL-Kurzname** fest und wählen Sie dann die Taxonomien, die dieser Typ braucht. Prüfen Sie die öffentliche URL-Basis, bevor Sie Links weitergeben.

## Eigenes CSS

Unter **CSS-Code** tragen Sie Stilregeln ein, die nur für diese Website gelten. Prüfen Sie die Byte-Anzahl unter dem Editor, bevor Sie **Speichern** wählen. Öffnen Sie die öffentliche Website, um das Ergebnis zu prüfen. Frühere Änderungen finden Sie unter **Revisionen**. Für Farben und Schriften verwenden Sie [Globale Stile](../guide/de/themes.md).

## CLI

Führen Sie diese Befehle als Administrator aus oder wählen Sie mit `--as LOGIN` ein ausführendes Konto. In einem Netzwerk ergänzen Sie `--site HOST`, für maschinenlesbare Ausgabe `--json`.

```text
press term list --taxonomy category
press term create --taxonomy category --name "Field notes" --slug field-notes
press term merge SOURCE_UUID TARGET_UUID
press term delete TERM_UUID
press content bulk bulk.json
press menu delete MENU_UUID
```

Übergeben Sie `press content bulk` 1–100 verschiedene Eintrags-IDs mit ihren Versionen aus `press content list --json` oder `press content get --json`. Setzen Sie mindestens eines der Felder `status`, `author_id`, `add_terms` oder `remove_terms`. Für den Papierkorb verwenden Sie `"status": "trash"` allein. Dieses Beispiel veröffentlicht einen Eintrag und fügt einen Begriff hinzu.

```json
{
  "items": [
    {"id": "00000000-0000-4000-8000-000000000001", "version": 2}
  ],
  "status": "published",
  "add_terms": ["00000000-0000-4000-8000-000000000002"]
}
```

Schlägt eine Mehrfachbearbeitung teilweise fehl, endet der Befehl mit Code 3 und meldet im JSON-Modus die Zahl der gespeicherten Einträge, die fehlgeschlagenen IDs und den Beleg zum Rückgängigmachen. Befehle für Begriffe und Menüs liefern die üblichen Exit-Codes für falschen Aufruf, fehlenden Datensatz, Konflikt und fehlende Berechtigung.

## Gleichzeitiges Bearbeiten

Hat jemand anderes einen Beitrag geöffnet, zeigt der Editor, wer die Bearbeitungssperre hält. **Übernehmen** überträgt die Sperre auf Ihren Tab. Der andere Tab behält seinen ungespeicherten Text und seine Blöcke im lokalen Sitzungsspeicher und kann sie mit **Entwurf wiederherstellen** zurückholen. Press prüft beim Speichern weiterhin die Version des Eintrags.
