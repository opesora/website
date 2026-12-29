# Het jaar afsluiten

Aan het einde van het jaar rondt u de laatste maand af, controleert u nog een paar dingen en sluit u het jaar af. De app boekt de winst van het jaar dan over naar het deel van de balans dat van de eigenaar is. Het nieuwe jaar begint met nul opbrengsten en nul kosten.

Het jaar in de app is altijd het kalenderjaar, van 1 januari tot en met 31 december. U kunt het op 31 december of later afsluiten, bijvoorbeeld in februari, als alle facturen binnen zijn. U kunt al in het nieuwe jaar werken voordat u het oude afsluit.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie. Gebruik deze cijfers niet voor een belastingaangifte of een gepubliceerde balans. Doe de laatste stappen samen met uw adviseur.

## Het jaar voorbereiden

Doe deze stappen in deze volgorde. Laat weg wat uw bedrijf niet heeft.

1. [Doorloop december](month-end.md#de-maand-doorlopen) zoals elke andere maand, maar vergrendel die niet.
2. [Boek de afschrijving](fixed-assets.md#de-afschrijving-boeken) tot en met december.
3. [Verdeel inkoopfacturen](accruals.md#een-inkoopfactuur-over-twee-jaar-verdelen) die deels voor volgend jaar zijn, zoals verzekeringen.
4. [Leg kosten zonder factuur vast](accruals.md#kosten-zonder-factuur-vastleggen) en [vorm voorzieningen](accruals.md#een-voorziening-vormen).
5. [Waardeer openstaande bedragen](currencies.md#openstaande-bedragen-aan-het-einde-van-een-periode-waarderen) in vreemde valuta op 31 december.
6. Loop de checklist hieronder door.
7. [Lees de winst-en-verliesrekening en de balans](reports.md) voor 31 december en laat ze aan uw adviseur zien.
8. [Sla een back-upbestand op](backup-restore.md#een-back-upbestand-opslaan). U kunt het afsluiten niet ongedaan maken, dus deze stap is belangrijk.
9. Sluit het jaar af.

Voor de stappen 2 tot en met 4 en de checklist is een Duits rekeningschema nodig. Gebruikt uw bedrijf de [kasbasis](cash-basis.md), laat dan de stappen 3, 4, 6 en 7 weg en lees in plaats daarvan uw winstberekening op kasbasis.

## De checklist doorlopen

1. Open **Financiën → Jaarafsluiting → Overlopende posten en jaareinde**.
2. Klik op **Checklist voor het jaareinde**.
3. Vul het **Boekjaar** in.
4. Staat er bij een regel **Open**, klik dan op **Ernaartoe** en werk het punt af.

![De checklist van 2026 met acht punten, allemaal klaar](images/year-checklist.png)

Als alles klaar is, ziet u **Geen openstaande punten**.

De checklist weet niet alles. Een inkoopfactuur die u bent vergeten, vindt de lijst niet. Ook merkt de lijst niet dat een verzekeringsfactuur deels voor volgend jaar is. De checklist houdt u ook niet tegen: u kunt het jaar afsluiten met openstaande punten.

## Het jaar afsluiten

In het voorbeeld had Studio Atlas in 2026 verkopen van € 2.000. De kosten waren € 300 voor de [bestelbus](fixed-assets.md) en € 300 voor de [verzekering](accruals.md). De winst is € 1.400.

1. Open **Financiën → Jaarafsluiting → Boekjaar afsluiten**.
2. Vul 31 december 2026 in bij **Vergrendelen tot en met**.
3. Vul het **Eindsaldo volgens de bank** van uw afschrift in, en het **Geteld kasgeld**. In het voorbeeld is nog niets betaald, dus beide zijn `0`.
4. Klik op **Boeking controleren**.
5. Controleer de eerste regel. Daar hoort **Bank en kas afgestemd** te staan. Is dat niet zo, lees dan [wat u bij een verschil doet](month-end.md#als-er-een-verschil-is).
6. Vergelijk het bedrag achter **Naar ingehouden winst boeken** met uw winst-en-verliesrekening. Hier zijn beide € 1.400.
7. Klik op **Periode vergrendelen**. *U kunt dit niet ongedaan maken.*

*Ingehouden winst* is de winst van eerdere jaren die in het bedrijf is gebleven.

Het jaar verschijnt nu onder aan de pagina. Klik op **ZIP voor de accountant** om [het bestand voor uw accountant op te slaan](month-end.md#het-bestand-voor-uw-accountant-opslaan).

Een bedrijf op kasbasis sluit het jaar op dezelfde pagina af. De app vergrendelt het jaar en boekt niets over.

## Het volgende jaar beginnen

U hoeft niets te doen. Er zijn geen beginsaldi om in te voeren.

- Wat u hebt en wat u nog moet betalen, loopt door in het nieuwe jaar: de bank, onbetaalde verkoopfacturen, onbetaalde inkoopfacturen, de bestelbus.
- Opbrengsten en kosten beginnen bij nul.

U kunt dit controleren. Open **Financiën → Rapporten → Saldibalans** en vul bij beide datums 1 januari in. In het voorbeeld begint het nieuwe jaar zo:

| Rekening | Begin |
| --- | --- |
| Pkw (auto’s) | € 6.900 |
| Aktive Rechnungsabgrenzung (vooruitbetaalde verzekering) | € 900 |
| Forderungen aus Lieferungen und Leistungen (debiteuren) | € 2.380 |
| Btw die u terugkrijgt | € 1.368 |
| Verbindlichkeiten aus Lieferungen und Leistungen (crediteuren) | € -9.768 |
| Btw die u moet betalen | € -380 |
| Gewinnvortrag (winst uit eerdere jaren) | € -1.400 |

Samen zijn de bedragen nul. Een min betekent credit. Voor de winst is dat juist.

Vergeet in januari niet om [te boeken wat aan de beurt is](accruals.md#boeken-wat-aan-de-beurt-is).

## Iets in een afgesloten jaar corrigeren

Een afgesloten jaar houdt elke boeking met een datum in dat jaar tegen. U kunt het niet opnieuw openen.

- *Een kleine fout:* corrigeer die in het nieuwe jaar, zoals bij [een vergrendelde maand](month-end.md#iets-in-een-vergrendelde-maand-corrigeren).
- *Een grote fout, of de belastingaangifte is al gedaan:* vraag uw adviseur voordat u iets boekt. Een correctie in het nieuwe jaar verandert de winst van het nieuwe jaar, niet die van het oude.
- *U merkte het meteen:* u kunt de [back-up](backup-restore.md) van vóór het afsluiten terugzetten. Alles wat u na die back-up hebt gedaan, ontbreekt dan.

## Als er iets misgaat

| Melding | Wat u kunt doen |
| --- | --- |
| **Sluit het boekjaar af op 12-31 (MM-DD).** | Vul de laatste dag van uw boekjaar in bij **Vergrendelen tot en met**. In Duitsland is dat 31 december. |
| **Kies een afsluitdatum die niet na de huidige boekdatum ligt.** | Het jaar is nog niet voorbij. |
| **De boekingsperiode is afgesloten.** | De dag is al vergrendeld. Hebt u 31 december vergrendeld onder **Overdracht aan de accountant**, dan wordt de winst overgeboekt als u het volgende jaar afsluit. |
