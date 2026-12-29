# Een maand afsluiten en aan uw accountant overdragen

Aan het einde van een maand controleert u of alles is vastgelegd, vergrendelt u de maand en slaat u een bestand op voor uw accountant. Een *vergrendelde* maand kan niet meer veranderen. Uw accountant kan dan op de cijfers bouwen.

U hoeft niet elke maand te vergrendelen. Hebt u weinig boekingen, dan is één keer per kwartaal genoeg. Vraag uw accountant naar diens voorkeur.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie. De app stuurt het bestand ook niet naar uw accountant. Dat doet u zelf.

## De maand doorlopen

Doe deze stappen in deze volgorde. Laat weg wat uw bedrijf niet heeft.

1. [Reik alle testfacturen uit](invoices.md) voor het werk van de maand.
2. [Leg alle inkoopfacturen en uitgaven vast](bills.md).
3. [Importeer het bankafschrift](bank.md) tot en met de laatste dag en koppel elke regel.
4. [Tel het contante geld](cash-count.md) op de laatste dag.
5. [Boek wat aan de beurt is](accruals.md#boeken-wat-aan-de-beurt-is), als u overlopende posten of terugkerende boekingen hebt.
6. [Boek de afschrijving](fixed-assets.md#de-afschrijving-boeken), als u dat elke maand doet.
7. [Waardeer openstaande bedragen](currencies.md#openstaande-bedragen-aan-het-einde-van-een-periode-waarderen) in vreemde valuta, als uw accountant dat elke maand wil.
8. [Lees het btw-rapport](tax-codes.md#het-btw-rapport-lezen). Het hoort overeen te komen met de btw-rekeningen.
9. [Lees de winst-en-verliesrekening](reports.md#zien-of-u-geld-hebt-verdiend). Lijkt het resultaat u juist?
10. [Sla een back-upbestand op](backup-restore.md#een-back-upbestand-opslaan).
11. Vergrendel de maand, zoals hieronder beschreven.

Lijkt iets in deze lijst niet te kloppen, corrigeer het dan *voordat* u de maand vergrendelt. Dan is het makkelijker.

## De maand vergrendelen

Dit is november 2026 in het voorbeeldbedrijf. Het heeft één testfactuur van € 500 verstuurd en één inkoopfactuur van € 100 betaald. Beide liepen via de bank, dus het bankafschrift eindigt op € 400.

1. Open **Financiën → Overdracht aan de accountant**.
2. Vul de laatste dag van de maand in bij **Vergrendelen tot en met**, hier 30 november 2026. Die mag niet later zijn dan vandaag.
3. Neem het laatste saldo van uw bankafschrift over in **Eindsaldo volgens de bank**: `400`.
4. Vul het getelde contante geld in bij **Geteld kasgeld**: `0`. Hebt u meer bankrekeningen of kassen, vul dan voor elk een veld in.
5. Klik op **Boeking controleren**.

![De controle: Bank en kas afgestemd, niets ongekoppeld, bank 400 en geen verschillen](images/month-review.png)

6. Controleer de eerste regel. Daar hoort **Bank en kas afgestemd** te staan. Dat betekent dat bank en kas in uw boekhouding gelijk zijn aan de werkelijkheid en dat er geen bankregel over is.
7. Controleer of **Bankverschil** en **Kasverschil** € 0,00 zijn.
8. Klik op **Periode vergrendelen**. *U kunt dit niet ongedaan maken.* Twijfelt u, klik dan op **Annuleren**.

Bovenaan toont **Vergrendeld tot en met** nu de datum.

### Als er een verschil is

Klik op **Annuleren** en zoek eerst de oorzaak. Meestal ontbreekt er een inkoopfactuur, een betaling of een boeking van bankkosten. Kent u de oorzaak en kunt u die nu niet wegnemen, schrijf die dan op bij **Verschillen verklaren**. De app vergrendelt de maand dan en meldt **Er blijven verklaarde verschillen**.

### Vergrendel 31 december niet hier

Gebruik [Het jaar afsluiten](year-end.md) voor de laatste maand van het jaar. Vergrendelt u 31 december op deze pagina, dan kan de app de winst op die dag niet meer overboeken.

## Het bestand voor uw accountant opslaan

Na het vergrendelen verschijnt de maand onder aan de pagina.

1. Gebruikt uw accountant DATEV, vink dan **Het DATEV-boekingsbestand toevoegen aan de ZIP voor de accountant** aan. Daarvoor hebt u eerst de [DATEV-instellingen](datev.md) nodig.
2. Klik op **ZIP voor de accountant** en kies waar u het bestand wilt opslaan.
3. Geef het bestand aan uw accountant.

| Bestand | Wat erin zit |
| --- | --- |
| **ZIP voor de accountant** | De originele inkoopfacturen, de pdf’s van uw testfacturen, bankregels, openstaande bedragen, en alle boekingen met hun rekeningen en btw |
| **ZIP met bewijsstukken** | De documenten en lijsten, zonder de boekingen en de btw-gegevens |

*Het bestand heeft geen wachtwoord.* Het bevat uw documenten en namen. Stuur het niet met een gewone e-mail. Gebruik een beveiligde manier, bijvoorbeeld een usb-stick of de uitwisselmap van uw accountant.

U kunt het bestand altijd opnieuw opslaan. De knoppen blijven op de pagina staan.

## Wat een vergrendelde maand tegenhoudt

Niemand kan nog iets toevoegen, annuleren of corrigeren met een datum in de vergrendelde periode. Probeert u het toch, dan meldt de app **De boekingsperiode is afgesloten.** Lezen, afdrukken en exporteren kan nog wel.

## Iets in een vergrendelde maand corrigeren

U maakt de correctie in een maand die nog open is. De vergrendelde cijfers blijven zoals ze zijn en de correctie is zichtbaar in de nieuwe maand.

In het voorbeeld krijgt de bakkerij € 50 korting op de novemberfactuur, nadat november is vergrendeld:

1. Open de factuur en klik op **Creditnota**.
2. Vul een datum na de vergrendeling in, hier 1 december 2026. Met 30 november weigert de app.
3. Vul het bedrag, een referentie en de reden in.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

| Wat er fout is | Wat u kunt doen, met een datum in een open maand |
| --- | --- |
| Een testfactuur | [Crediteer of annuleer de factuur](invoices.md) |
| Een inkoopfactuur is verkeerd vastgelegd | [Leg een creditnota bij de inkoopfactuur vast](bills.md) en leg de factuur daarna opnieuw vast |
| Een inkoopfactuur is vergeten | Leg de factuur vast met een datum in de open maand en vertel het uw accountant |
| Kosten staan op de verkeerde rekening | [Maak een correctieboeking](ledger.md#een-bedrag-naar-een-andere-rekening-verplaatsen) |

Heeft uw accountant het bestand al, vertel dan over de correctie. Die kan de btw veranderen van een maand waarvoor u al aangifte hebt gedaan.

## Als er iets misgaat

| Melding | Wat u kunt doen |
| --- | --- |
| **Kies een afsluitdatum die niet na de huidige boekdatum ligt.** | De datum ligt in de toekomst. |
| **Verklaar alle niet-gekoppelde posten en alle bank- en kasverschillen.** | Ga naar [Betalingen koppelen](bank.md) en werk de open regels af, of schrijf de reden op bij **Verschillen verklaren**. |
| **Maak vóór de overdracht de PDF’s van alle uitgereikte documenten.** | Open de factuur en maak de pdf. |
| **Er is niets om over te dragen. Selecteer een periode met boekingen.** | Er is geen boeking in deze periode. U hoeft die niet te vergrendelen. |
| **De lonen zijn nog niet verwerkt. Overleg met de eigenaar voordat u afsluit. Boek de lonen na het afsluiten in een open periode.** | Maak eerst het [bestand voor de salarisadministratie](people.md) af. |
