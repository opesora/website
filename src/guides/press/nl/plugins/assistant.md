# Schrijfassistent

De schrijfassistent wordt met Press meegeleverd en is standaard niet geïnstalleerd. De assistent verbetert tekst in de editor en stelt titels, samenvattingen en metabeschrijvingen voor. Hij werkt met Claude, OpenAI of een model dat met Ollama op uw eigen computer of server draait.

1. Open **Plugins**. Kies onder **Inbegrepen bij Press** bij Schrijfassistent **Installeren**.
2. Controleer de gevraagde toegang, keur die goed en kies **Installeren en activeren**.
3. Kies een dienst, vul de instellingen in en sla ze op.

| Dienst | Wat u nodig hebt |
|---|---|
| Claude | Een API-sleutel uit de Claude Console. Het model staat ingesteld op `claude-opus-5-6`. U kunt een andere Claude-modelnaam invullen. |
| OpenAI | Een API-sleutel van het OpenAI-platform en de exacte naam van een model in uw account. |
| Ollama | Een draaiende Ollama en de naam van een geïnstalleerd model zoals `ollama list` die toont. |

Claude en OpenAI brengen de kosten in rekening bij het account waarvan de sleutel is. Bij een Claude- of ChatGPT-abonnement is API-gebruik niet inbegrepen, tenzij de aanbieder dat vermeldt. Claude Opus 5.6 is niet beschikbaar voor organisaties met een overeenkomst waarbij geen gegevens worden bewaard, omdat het een bewaartermijn van 30 dagen nodig heeft. Kies in dat geval een ander model.

## De assistent in de editor gebruiken

- **Tekst.** Selecteer een blok, meerdere tekstblokken of een deel van een alinea en kies daarna de knop met de sterretjes in de blokwerkbalk. Kies een actie zoals **Schrijfstijl verbeteren** of beschrijf wat u wilt. U kunt het voorstel bewerken voordat u de tekst vervangt of het eronder invoegt.
- **Titel, samenvatting en metabeschrijving.** Open het tabblad **Document** en kies een voorstel onder **Schrijfassistent**.
- **Nieuwe tekst.** Selecteer een lege alinea, open de assistent en geef aan wat er moet worden geschreven.

Er verandert niets in uw concept totdat u een voorstel kiest. Met **Ongedaan maken** draait u een tekstwijziging terug. Controleer namen, getallen en feiten, want een model kan zich vergissen. Kleine lokale modellen maken meer fouten dan grote.

## Wat er wordt verstuurd

Wanneer een auteur een actie kiest, stuurt Press de geselecteerde tekst, de titel, de instructie van de auteur en de schrijfstijl van de site naar de gekozen dienst. Bij voorstellen voor de titel, samenvatting en metabeschrijving wordt de tekst van het hele item verstuurd. Het venster noemt de dienst voordat er iets wordt verstuurd. Press verstuurt niets op de achtergrond en bewaart geen kopie van verzoeken of antwoorden.

Alleen gebruikers die inhoud mogen bewerken, kunnen de assistent gebruiken. De voorwaarden van de aanbieder bepalen hoe lang die de tekst bewaart. Vermeld de dienst in uw interne regels als auteurs met vertrouwelijke tekst werken.

## API-sleutels

Press versleutelt een opgeslagen sleutel met de installatiesleutel van de site en toont die nooit meer, ook niet in de API. Een back-up bevat de versleutelde sleutel. Herstelt u die back-up op een server met een andere installatiesleutel, voer de API-sleutel dan opnieuw in. Als u de plug-in verwijdert, wordt de sleutel gewist.

## Ollama verbinden

Eén afzonderlijke site kan Ollama zonder verdere instellingen bereiken op het standaardadres `http://127.0.0.1:11434`. Zet een ander adres in `press.toml` en start Press opnieuw.

```toml
local_services = ["http://127.0.0.1:11435", "http://192.0.2.10:11434"]
```

U kunt ook `PRESS_LOCAL_SERVICES` instellen op een lijst gescheiden door komma’s. De lijst vervangt het standaardadres. Op een [netwerk van sites](../multisite.md) is geen enkel lokaal adres toegestaan totdat de operator het vermeldt, omdat site-eigenaren de server delen. Een lege lijst schakelt lokale diensten uit.

Het eerste verzoek na een pauze kan traag zijn terwijl Ollama het model laadt. Press wacht maximaal 100 seconden.

## Beperkingen

Eén verzoek verwerkt ongeveer 26 KB tekst. Bij langere items gebruiken voorstellen het begin van de tekst en meldt het venster dit. De assistent leest geen afbeeldingen en kan er dus geen alternatieve tekst voor schrijven.
