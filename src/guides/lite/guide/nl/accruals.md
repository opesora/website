# Opbrengsten en kosten in het juiste jaar zetten

Voor deze functie is een Duits [rekeningschema](chart.md) nodig. U hebt de functie niet nodig als uw bedrijf de [kasbasis](chart.md#balans-of-kasbasis-kiezen) gebruikt. De pagina staat dan niet in uw menu.

Een jaarbalans hoort alle kosten te tonen in het jaar waar ze bij horen, los van het moment waarop u betaalt. Betaalt u in oktober een jaarverzekering, dan horen drie maanden bij dit jaar en negen bij het volgende. Een *overlopende post* is een boeking die zo’n bedrag in het juiste jaar zet.

De meeste kleine bedrijven hebben er maar een paar. Vraag uw adviseur welke voor u van belang zijn. Veel bedrijven laten kleine bedragen weg.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Het geval vinden dat bij u past

Alles staat op de pagina **Financiën → Jaarafsluiting → Overlopende posten en jaareinde**.

| Wat er is gebeurd | Voorbeeld | Wat u kunt doen |
| --- | --- | --- |
| U hebt dit jaar een inkoopfactuur gekregen, maar een deel is voor volgend jaar | Jaarverzekering | [Verdeel de inkoopfactuur](#een-inkoopfactuur-over-twee-jaar-verdelen) |
| U hebt dit jaar iets gefactureerd wat u volgend jaar doet | Vooruitbetaald jaaronderhoud | Hetzelfde, met de regel van uw factuur |
| U hebt dit jaar iets gebruikt, maar de factuur komt volgend jaar | Stroom voor december | [Leg kosten zonder factuur vast](#kosten-zonder-factuur-vastleggen) |
| Er komen kosten, maar u weet niet precies hoeveel of wanneer | Het werk van de adviseur aan uw jaarrekening | [Vorm een voorziening](#een-voorziening-vormen) |
| Dezelfde boeking komt elke maand terug | Lease van een printer | [Stel een terugkerende boeking in](#een-terugkerende-boeking-instellen) |

## Een inkoopfactuur over twee jaar verdelen

In dit voorbeeld krijgt Studio Atlas op 1 oktober 2026 een verzekeringsfactuur van € 1.200. Die geldt voor oktober 2026 tot en met september 2027. [Leg de inkoopfactuur](bills.md) eerst vast zoals altijd. Er staat geen btw op, dus kies de btw-code FREI. Daarna:

1. Open **Financiën → Jaarafsluiting → Overlopende posten en jaareinde** en klik op **Overlopende posten**.
2. Klik op **Bedrag over perioden verdelen**.
3. Kies bij **Inkoopfactuur, factuurregel of boeking** de verzekeringsfactuur.
4. Vul 1 oktober 2026 in bij **Dienst vanaf** en 30 september 2027 bij **Dienst tot en met**.
5. Klik op **Boeking controleren**. U ziet één boeking van € 900 op 31 december.
6. Klik op **Testboeking bevestigen**.

![Het schema van de verzekering: 900 euro doorgeschoven en negen open boekingen van 100 euro van januari tot en met september 2027](images/accrual-deferral.png)

Eén maand kost € 100. Oktober, november en december zijn samen € 300 en blijven in 2026. De andere € 900 wacht op de balans onder *Aktive Rechnungsabgrenzung* (vooruitbetaalde kosten). Dat betekent: betaald, maar nog niet gebruikt.

Volgend jaar gaat er elke maand € 100 terug naar de kosten. De app doet dit niet vanzelf. Zie [Boeken wat aan de beurt is](#boeken-wat-aan-de-beurt-is).

De bedragen zijn zonder btw, want de btw wordt niet uitgesteld. Doe dit voordat u [het jaar afsluit](year-end.md). Zodra het jaar van de inkoopfactuur is vergrendeld, kunt u de factuur niet meer verdelen.

Eindigt het contract eerder, klik dan op **Restant laten vrijvallen**.

## Kosten zonder factuur vastleggen

U hebt in december voor ongeveer € 500 stroom gebruikt, maar de factuur komt in januari.

1. Klik op **Voorzieningen en nog te betalen kosten**.
2. Klik op **Kosten zonder inkoopfactuur**.
3. Kies de **Kostenrekening** voor de kosten.
4. Vul `500` in bij **Bedrag**, 31 december 2026 als **Datum**, en een **Reden**.
5. Klik op **Boeking controleren**. U ziet twee boekingen: de kosten op 31 december en het tegengestelde op 1 januari.
6. Klik op **Testboeking bevestigen**.

Leg de factuur vast zoals altijd wanneer die komt. De boeking van 1 januari haalt er € 500 af. Het volgende jaar draagt dus alleen het verschil tussen uw schatting en de echte factuur.

## Een voorziening vormen

Een *voorziening* is een bedrag dat u in uw boekhouding opzijzet voor kosten die u verwacht. Er wordt geen geld verplaatst. In dit voorbeeld verwacht u dat u uw adviseur € 3.000 moet betalen voor de jaarrekening van 2026.

1. Klik op **Voorzieningen en nog te betalen kosten** en daarna op **Voorziening vormen**.
2. Kies bij **Soort** de optie **Kosten van jaarrekening en controle**. De app stelt de rekeningen voor.
3. Vul `3000` in bij **Bedrag**, de laatste dag van het jaar als **Datum**, en een **Reden**.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

Als de factuur in het volgende jaar komt, bijvoorbeeld € 2.600:

1. Leg de inkoopfactuur vast.
2. Ga terug naar de voorziening en klik op **Gebruiken**.
3. Vul de datum en `2600` in, kies de **Inkoopfactuur** en vul een reden in.
4. Bevestig. Van de voorziening is nog € 400 over.
5. De rest hebt u niet nodig. Klik op **Laten vrijvallen**, vul de datum, `400` en een reden in, en bevestig. De € 400 telt als opbrengst.

Blijft een voorziening na het einde van een jaar staan, controleer dan of het bedrag nog klopt. Is dat zo, klik dan op **Als gecontroleerd markeren**.

## Een terugkerende boeking instellen

Gebruik dit voor een boeking die altijd hetzelfde bedrag heeft en geen btw bevat die u kunt terugkrijgen. Staat er btw op een factuur, leg dan de inkoopfactuur vast.

1. Klik op **Terugkerende boekingen** en daarna op **Nieuwe terugkerende boeking**.
2. Vul een **Tekst** in, bijvoorbeeld `Lease printer`.
3. Kies bij **Debet** de rekening van de kosten. Kies bij **Credit** de bank of een andere rekening.
4. Vul het **Bedrag** en de **Eerste boeking** in.
5. Kies het **Interval**: maandelijks, per kwartaal of jaarlijks.
6. Kies bij **Loopt** hoelang het doorgaat.
7. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

Hiermee is alleen het plan opgeslagen. De app stelt elke boeking voor als de dag is gekomen.

## Boeken wat aan de beurt is

De app boekt een geplande boeking nooit vanzelf. Doe dit aan het einde van elke maand:

1. Klik op **Uit te voeren boekingen**.
2. Vul de laatste dag van de maand in bij **Uit te voeren tot en met**.
3. Controleer de lijst. Haal het vinkje weg bij wat u nu niet wilt boeken.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

In het voorbeeld heeft de lijst op 31 januari 2027 één regel: € 100 voor de verzekering.

Is een terugkerende boeking een keer niet nodig, klik dan op **Overslaan** en geef een reden op. Is de maand al vergrendeld, dan gebruikt de app de eerste open dag.

## Een fout corrigeren

Klik naast de boeking op **Boeking annuleren**. De app boekt het tegengestelde. Is de inkoopfactuur gewijzigd nadat u die hebt verdeeld, dan meldt de app dat. Klik dan op **Restant laten vrijvallen** en verdeel de factuur opnieuw.

## Zien wat nog openstaat

**Checklist voor het jaareinde** toont wat voor een jaar nog niet klaar is. [Het jaar afsluiten](year-end.md#de-checklist-doorlopen) legt de lijst uit.
