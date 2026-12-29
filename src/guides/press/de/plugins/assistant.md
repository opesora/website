# Schreibassistent

Der Schreibassistent wird mit Press geliefert, ist aber standardmäßig nicht installiert. Er verbessert Text im Editor und schlägt Titel, Textauszüge und Meta-Beschreibungen vor. Er arbeitet mit Claude, OpenAI oder einem Modell, das mit Ollama auf Ihrem eigenen Computer oder Server läuft.

1. Öffnen Sie **Plugins**. Wählen Sie unter **In Press enthalten** beim Schreibassistenten **Installieren**.
2. Prüfen Sie den angeforderten Zugriff, genehmigen Sie ihn und wählen Sie **Installieren und aktivieren**.
3. Wählen Sie einen Dienst, füllen Sie seine Einstellungen aus und speichern Sie.

| Dienst | Was Sie brauchen |
|---|---|
| Claude | Einen API-Schlüssel aus der Claude Console. Als Modell ist `claude-opus-5-6` eingestellt. Sie können den Namen eines anderen Claude-Modells eingeben. |
| OpenAI | Einen API-Schlüssel der OpenAI-Plattform und den genauen Namen eines Modells in Ihrem Konto. |
| Ollama | Ein laufendes Ollama und den Namen eines installierten Modells, wie ihn `ollama list` anzeigt. |

Claude und OpenAI rechnen die Nutzung über das Konto ab, zu dem der Schlüssel gehört. Ein Abonnement von Claude oder ChatGPT umfasst die API-Nutzung nur, wenn der Anbieter das angibt. Claude Opus 5.6 steht Organisationen mit einer Vereinbarung zur Null-Datenspeicherung (Zero Data Retention) nicht zur Verfügung, weil es eine Aufbewahrung von 30 Tagen erfordert. Wählen Sie in diesem Fall ein anderes Modell.

## Im Editor verwenden

- **Text.** Wählen Sie einen Block, mehrere Textblöcke oder einen Teil eines Absatzes aus und klicken Sie in den Blockwerkzeugen auf die Schaltfläche mit dem Funkelsymbol. Wählen Sie eine Aktion wie **Schreibstil verbessern** oder beschreiben Sie, was Sie möchten. Sie können den Vorschlag bearbeiten, bevor Sie den Text ersetzen oder den Vorschlag darunter einfügen.
- **Titel, Textauszug und Meta-Beschreibung.** Öffnen Sie den Tab **Dokument** und wählen Sie unter **Schreibassistent** einen Vorschlag.
- **Neuer Text.** Wählen Sie einen leeren Absatz, öffnen Sie den Assistenten und geben Sie an, was er schreiben soll.

An Ihrem Entwurf ändert sich nichts, bis Sie einen Vorschlag wählen. Mit **Rückgängig** nehmen Sie eine Textänderung zurück. Prüfen Sie Namen, Zahlen und Fakten, denn ein Modell kann sich irren. Kleine lokale Modelle machen mehr Fehler als große.

## Was gesendet wird

Wählt ein Autor eine Aktion, sendet Press den ausgewählten Text, den Titel, die Anweisung des Autors und den Schreibstil der Website an den gewählten Dienst. Für Vorschläge zu Titel, Textauszug und Meta-Beschreibung wird der Text des gesamten Eintrags gesendet. Der Dialog nennt den Dienst, bevor etwas gesendet wird. Press sendet nichts im Hintergrund und bewahrt keine Kopie von Anfragen oder Antworten auf.

Nur Benutzer, die Inhalte bearbeiten dürfen, können den Assistenten verwenden. Wie lange der Anbieter den Text aufbewahrt, regeln dessen eigene Bedingungen. Erwähnen Sie den Dienst in Ihren internen Regeln, wenn Autoren mit vertraulichen Texten arbeiten.

## API-Schlüssel

Press verschlüsselt einen gespeicherten Schlüssel mit dem Einrichtungsschlüssel der Website und zeigt ihn nie wieder an, auch nicht über die API. Eine Sicherung enthält den verschlüsselten Schlüssel. Wenn Sie sie auf einem Server mit einem anderen Einrichtungsschlüssel wiederherstellen, geben Sie den API-Schlüssel erneut ein. Beim Entfernen des Plugins wird der Schlüssel gelöscht.

## Ollama verbinden

Eine einzelne Website erreicht Ollama unter der Standardadresse `http://127.0.0.1:11434` ohne weitere Einrichtung. Eine andere Adresse tragen Sie in `press.toml` ein und starten Press neu.

```toml
local_services = ["http://127.0.0.1:11435", "http://192.0.2.10:11434"]
```

Sie können auch `PRESS_LOCAL_SERVICES` auf eine durch Kommas getrennte Liste setzen. Die Liste ersetzt die Standardadresse. In einem [Netzwerk von Websites](../multisite.md) ist keine lokale Adresse erlaubt, bis der Betreiber sie einträgt, weil sich die Website-Eigentümer den Server teilen. Eine leere Liste schaltet lokale Dienste aus.

Die erste Anfrage nach einer Pause kann langsam sein, während Ollama das Modell lädt. Press wartet bis zu 100 Sekunden.

## Grenzen

Eine Anfrage verarbeitet etwa 26 KB Text. Bei längeren Einträgen beruhen die Vorschläge auf dem Anfang des Textes, und der Dialog weist darauf hin. Der Assistent liest keine Bilder und kann daher keine Alternativtexte für sie schreiben.
