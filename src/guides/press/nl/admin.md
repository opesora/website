# Beheer van Press

## Werken met lijsten

Gebruik **Berichten**, **Pagina’s** of een eigen inhoudslijst om items te vinden. Elke pagina heeft een eigen selectievakje om alles te selecteren en de selectie blijft behouden als u naar een andere pagina gaat. **Alle overeenkomende items selecteren** selecteert de bewerkbare items binnen de huidige zoekopdracht en filters. Als u een filter wijzigt, vervalt de selectie.

**In bulk bewerken** wijzigt de status of auteur of voegt categorieën en tags toe en verwijdert ze. **Naar de prullenbak** is beschikbaar voor geselecteerde items. Press slaat maximaal 100 items per transactie op en vermeldt afzonderlijke fouten, ook voor items die na het selecteren zijn bewerkt. Gebruik binnen 15 minuten **Ongedaan maken** in de melding. Een deel kan ongedaan worden gemaakt zolang de opgeslagen itemversies nog overeenkomen.

Om later één item te herstellen, selecteert u **Prullenbak**, zoekt u op titel en kiest u **Als concept herstellen** onder de titel. Controleer het concept voordat u het opnieuw publiceert.

**Snel bewerken** wijzigt titel, slug, status, datum, auteur, categorieën en tags. Voer een publicatiedatum in de tijdzone van de site in. Voor gepubliceerde items zijn datums in het verleden toegestaan, voor geplande items datums in de toekomst.

## Termen en taxonomieën

Open **Categorieën**, **Tags** of **Taxonomieën**. Definities van eigen taxonomieën hebben een sleutel, een naam, een beschrijving en schakelaars voor bovenliggende termen en openbare archieven. Wijs een eigen taxonomie toe aan een inhoudstype via **Instellingen → Inhoudstypen**.

Selecteer bij een hiërarchische taxonomie een bovenliggende term wanneer u een term bewerkt. In de termenlijst springen onderliggende termen in. Als u een term verwijdert, gaan de toewijzingen en onderliggende termen naar de bovenliggende term als die er is. Op het hoogste niveau wordt de term bij verwijdering van de items gehaald en worden onderliggende termen hoofdtermen. Bij samenvoegen worden items toegewezen aan de geselecteerde term in dezelfde taxonomie. Eerdere openbare term-URL’s leiden om naar de vervangende term of naar het berichtenoverzicht.

## Media en menu’s

Schakel in **Media** tussen Raster en Lijst, zoek op bestandsnaam of filter op bestandstype en uploadmaand in UTC. **Bijlage** opent de detailpagina voor ingelogde gebruikers met metadata en de oorspronkelijke download. Selecteer bestanden en bevestig de verwijdering in één keer voor alle bestanden. Press behoudt bestanden die in gebruik zijn en meldt de verwijzingen die de ingelogde gebruiker mag zien.

Open in **Weergave → Menu’s** een opgeslagen menu en kies **Menu verwijderen**. De bevestiging noemt de toegewezen gebieden. Als u bevestigt, wordt het menu verwijderd en vervallen de toewijzingen.

## Schrijfinstellingen

**Standaardstatus voor berichten** bepaalt met welke status nieuwe berichten beginnen. Kies **Concept** voor werk in uitvoering of **Wacht op beoordeling** als een redacteur inzendingen moet beoordelen. Of iemand kan publiceren, hangt nog steeds af van de [rol](../guide/nl/people.md) van de schrijver.

## Leesinstellingen

Kies gepubliceerde pagina’s voor **Homepage**, **Berichtenpagina** en **404-pagina**. Beperk met **Berichten per pagina** het aantal vermeldingen in een lijst. Controleer na het opslaan de homepage en een niet-bestaand adres in een privévenster.

## Media-instellingen

**Maximale uploadgrootte (MiB)** accepteert 1 tot 32. Vul bij **Toegestane mediatypen** MIME-typen in, gescheiden door komma’s, zoals `image/png`. Zie [problemen met uploads oplossen](../guide/nl/problems.md#upload-mislukt).

## Permalinkinstellingen

**Omleidingsstatus** bepaalt de status van permanente omleidingen. Zowel 301 als 308 geeft een permanente verhuizing aan. Zie [Omleidingen](../guide/nl/sharing.md#2-oude-adressen-doorsturen) voor afzonderlijke oude paden.

## Zoeken en vindbaarheid

Beheerders kunnen [de bestanden voor zoekdiensten beheren](../guide/nl/sharing.md#4-bestanden-voor-zoekdiensten-beheren) in Instellingen. Migratie 028 maakt voor elke site de geversioneerde instelling `site.discovery` aan. Bij bestaande sites zijn sitemaps aanvankelijk ingeschakeld, gelden de oorspronkelijke regels voor crawlers en is `llms.txt` uitgeschakeld. Een back-up bevat deze instelling samen met de sitedatabase.

Bij uitgelichte links wordt gezocht naar de letterlijke tekst in titels, ongeacht hoofdletters en kleine letters, ook in het Oekraïens en Duits. De keuzelijst toont de eerste 30 resultaten op publicatiedatum. Probeer een mislukt voorbeeld opnieuw om met hetzelfde concept verder te werken.

Statische exports bevatten de ingeschakelde bestanden voor zoekdiensten in elke inhoudstaal. De export volgt uitgelichte links ook wanneer sitemaps zijn uitgeschakeld. Genereer de mirror opnieuw nadat u deze instellingen hebt gewijzigd.

Het voorbeeld gebruikt `POST /api/v1/discovery/preview` en accepteert de voorgestelde instelling in `value`, een optionele inhoudstaal in `language` en een optionele titel in `search`. Er wordt nooit een wijziging opgeslagen. Gebruik voor het opslaan het gewone endpoint voor instellingen met de actuele ETag. Voor beide bewerkingen is een beheerder nodig met het recht om instellingen te beheren.

Press stelt links samen uit de actuele canonieke paden, de geconfigureerde openbare origin en het taalvoorvoegsel. Bij elke generatie worden de ID’s van uitgelichte inhoud opnieuw opgezocht. Niet-beschikbare links en lege secties verdwijnen uit de openbare uitvoer. Als u sitemaps uitschakelt, zijn ook de deelbestanden niet meer rechtstreeks bereikbaar. De editor voor crawlerregels accepteert opmerkingen, User-agent, Allow en Disallow. Zet geen vertrouwelijke informatie in openbare regels, beschrijvingen en koppen.

## Inhoudstypen

Gebruik een apart type voor vermeldingen met een gemeenschappelijke structuur, zoals evenementen. Stel **Naam**, **Meervoud** en **Slug** in en kies daarna de taxonomieën die dit type nodig heeft. Controleer de openbare basis-URL voordat u links deelt.

## Eigen CSS

Gebruik **CSS-code** voor stijlregels die alleen voor deze site gelden. Controleer het aantal bytes onder de editor voordat u **Opslaan** kiest. Open de openbare site om het resultaat te controleren. Bekijk eerdere wijzigingen onder **Revisies** of gebruik [Globale stijlen](../guide/nl/themes.md) voor kleuren en lettertypen.

## CLI

Voer deze opdrachten uit als beheerder of kies een actor met `--as LOGIN`. Voeg op een netwerk `--site HOST` toe en gebruik `--json` voor machineleesbare uitvoer.

```text
press term list --taxonomy category
press term create --taxonomy category --name "Field notes" --slug field-notes
press term merge SOURCE_UUID TARGET_UUID
press term delete TERM_UUID
press content bulk bulk.json
press menu delete MENU_UUID
```

Geef voor `press content bulk` 1–100 verschillende item-ID’s op met hun versies uit `press content list --json` of `press content get --json`. Stel minstens één van `status`, `author_id`, `add_terms` of `remove_terms` in. Gebruik `"status": "trash"` als enige wijziging voor de prullenbak. Dit voorbeeld publiceert een item en voegt een term toe.

```json
{
  "items": [
    {"id": "00000000-0000-4000-8000-000000000001", "version": 2}
  ],
  "status": "published",
  "add_terms": ["00000000-0000-4000-8000-000000000002"]
}
```

Een gedeeltelijk mislukte bulkbewerking eindigt met exitcode 3 en meldt in JSON-modus het aantal verwerkte items, de mislukte ID’s en het bewijs om de bewerking ongedaan te maken. Opdrachten voor termen en menu’s geven de gebruikelijke exitcodes voor onjuist gebruik, ontbrekende records, conflicten en rechten.

## Gelijktijdig bewerken

Als een andere redacteur een bericht heeft geopend, toont de editor wie de bewerkingsvergrendeling heeft. **Overnemen** verplaatst de vergrendeling naar uw tabblad. Het andere tabblad bewaart de niet-opgeslagen tekst en blokken in de lokale sessieopslag en kan ze terughalen met **Concept herstellen**. Bij het opslaan controleert Press nog steeds de itemversie.
