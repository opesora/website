# Suchmaschinen, Teilen und Statistik

Bestimmen Sie, welche Informationen beim Teilen eines Beitrags angeboten werden. Andere Dienste entscheiden selbst, was sie anzeigen.

## 1. Vorschau vorbereiten

Öffnen Sie im [Beitrag](write-a-post.md) den Bereich **Dokument**. Schreiben Sie unter **Meta-Beschreibung** eine kurze Beschreibung für Suchmaschinen und unter **Beschreibung für soziale Medien** einen Text zum Teilen. Wählen Sie über **Bild für soziale Medien auswählen** ein [Bild](media.md) und prüfen Sie die Vorschau. Veröffentlichen und kontrollieren Sie die Adresse.

![Beschreibung und Bild für soziale Medien](images/sharing.png)

## 2. Alte Adressen weiterleiten

Öffnen Sie **Werkzeuge** → **Weiterleitungen** → **Weiterleitung hinzufügen**. Tragen Sie unter **Alte Adresse** den bisherigen Pfad und unter **Neue Adresse** den neuen Pfad ein. Wählen Sie **Weiterleitung speichern**. Testen Sie den alten Link in einem privaten Fenster. [Weitere Informationen](../../de/install.md#alte-adressen-weiterleiten).

## 3. Google-Dienste bei Bedarf verbinden

Prüfen Sie zuerst die [Datenschutzeinstellungen](privacy.md). Wählen Sie unter **Plugins** das Plugin für Google Analytics und Search Console. Prüfen Sie vor der Aktivierung die Berechtigungen. Tragen Sie die Mess-ID und den Bestätigungscode ein. Wählen Sie **Plugin-Einstellungen speichern** und [prüfen Sie die Einwilligung](privacy.md#2-einwilligung-prüfen). [Plugin-Anleitung](../../de/plugins/google.md).

## 4. Dateien für Suchdienste verwalten

Öffnen Sie als Administrator **Einstellungen** → **Suche & Auffindbarkeit**. Die Vorschau zeigt ungespeicherte Änderungen. Speichern Sie alle drei Bereiche gemeinsam.

![Auswahl der Inhaltstypen und Archive mit Vorschau der Sitemap](images/discovery.png)

1. Lassen Sie unter **Sitemap** die Option **XML-Sitemaps erstellen** aktiviert. Wählen Sie Inhaltstypen und Taxonomiearchive aus. Prüfen Sie die **Beispieladressen** und wählen Sie **Adresse kopieren**, um den Index bei einer Suchmaschine einzureichen. Wenn Sie die Erstellung ausschalten, entfallen der Index, die Teildateien und die Verweise in `robots.txt`.
2. Bearbeiten Sie unter `robots.txt` die **Crawler-Regeln**. Beginnen Sie mit `User-agent: *` und ergänzen Sie etwa `Disallow: /beispiel/`. Sie können einzelne KI-Crawler auswählen. Geben Sie denselben Namen nicht zusätzlich im Text ein. **Standardregeln wiederherstellen** setzt diesen Bereich zurück. Die Regeln sind öffentliche Bitten an Suchdienste. Schützen Sie vertrauliche Inhalte über die Sichtbarkeit.
3. Aktivieren Sie unter `llms.txt` die Option **llms.txt für alle Inhaltssprachen veröffentlichen**. Geben Sie eine öffentliche **Website-Beschreibung** ein. Wählen Sie **Abschnitt hinzufügen**, vergeben Sie einen Titel und wählen Sie über **Empfohlenen Link hinzufügen** veröffentlichte Inhalte aus. Suchen Sie bei Bedarf nach dem Titel. Wiederholen Sie das für jede Sprache. Private, passwortgeschützte und auf Mitglieder beschränkte Inhalte, Einträge mit noindex, ausgeschlossene Typen und leere Abschnitte entfallen.
4. Wählen Sie **Einstellungen speichern**. Prüfen Sie die Links in einem privaten Fenster. Für die Standardsprache gelten `/sitemap.xml` und `/llms.txt`. Ist Deutsch eine zusätzliche Sprache, gelten `/de/sitemap.xml` und `/de/llms.txt`. Alle Sprachen teilen sich `/robots.txt`.
