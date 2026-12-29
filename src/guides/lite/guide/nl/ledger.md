# Een boeking opzoeken en corrigeren

Een *boeking* is één vastlegging in uw boekhouding. Elke boeking heeft minstens twee regels: op de ene rekening komt het bedrag *debet*, op de andere *credit*. Beide kanten zijn altijd gelijk. U schrijft deze regels niet zelf. De app doet dat als u een factuur, een inkoopfactuur of een betaling bevestigt.

U hebt dit hoofdstuk nodig als u wilt weten waar een getal vandaan komt, of als iets op de verkeerde rekening is geboekt.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Een boeking op datum opzoeken

Het *journaal* toont alle boekingen op volgorde van datum.

1. Open **Financiën → Boekhouding → Journaal**.
2. Vul **Van** en **Tot en met** in.
3. Klik op een regel om de rekeningen te zien.

![Het journaal van november met een testfactuur van 1.190 en een inkoopfactuur van 119, elk met hun rekeningen](images/journal.png)

Zo heeft de app de twee voorbeelden uit het hoofdstuk over [btw-codes](tax-codes.md#een-btw-code-gebruiken) geboekt:

| Boeking | Debet | Credit |
| --- | --- | --- |
| Testfactuur, € 1.000 plus € 190 btw | De klant moet u € 1.190 betalen | Verkopen € 1.000, btw die u moet betalen € 190 |
| Inkoopfactuur, € 100 plus € 19 btw | Kantoorartikelen € 100, btw die u terugkrijgt € 19 | U moet de leverancier € 119 betalen |

Klik op **Bron** om de factuur achter een boeking te openen. **Bekijken** toont die aan de zijkant, zodat u op uw plek blijft.

De nummers voor de namen, zoals 1400, horen bij het Duitse [rekeningschema](chart.md). Een bedrijf zonder rekeningschema ziet alleen namen.

## Eén rekening bekijken

Het *grootboek* toont dezelfde boekingen, gesorteerd op rekening.

1. Open **Financiën → Boekhouding → Grootboek**.
2. Vul **Van** en **Tot en met** in.
3. Kies de **Rekening**, bijvoorbeeld de bank.

U ziet de waarde aan het begin, elke boeking en het saldo na elke boeking. Het laatste saldo van de bank hoort gelijk te zijn aan dat op uw bankafschrift. Is dat niet zo, ga dan naar [Een bankafschrift importeren en betalingen koppelen](bank.md).

## De juiste manier van corrigeren kiezen

De app wijzigt of verwijdert nooit een boeking. U voegt een tweede toe die de eerste corrigeert. Beide blijven zichtbaar, zodat iedereen kan volgen wat er is gebeurd.

| Wat er fout is | Wat u kunt doen |
| --- | --- |
| Een testfactuur | [Crediteer of annuleer de factuur](invoices.md) |
| Een inkoopfactuur | [Leg een creditnota bij de inkoopfactuur vast](bills.md) |
| Een betaling | Draai de betaling terug in de factuur of inkoopfactuur waar ze bij hoort |
| Een afschrijving of een bedrijfsmiddel | [Maak dit ongedaan in de lijst van vaste activa](fixed-assets.md#een-fout-corrigeren) |
| Kosten staan op de verkeerde rekening, maar het bedrag klopt | [Maak een correctieboeking](#een-bedrag-naar-een-andere-rekening-verplaatsen) |

## Een bedrag naar een andere rekening verplaatsen

Een *correctieboeking* is een boeking die u zelf schrijft. In dit voorbeeld is € 100 geboekt als kantoorartikelen, maar het ging om een reis. Het voorbeeld gebruikt de rekeningen van SKR03. De app toont de Duitse namen van deze rekeningen.

1. Open **Financiën → Boekhouding → Correctieboekingen**.
2. Vul de **Datum** in, hier 15 november 2026.
3. Kies bij **Debet** de rekening waar de kosten thuishoren: 4660, Reisekosten Arbeitnehmer (reiskosten van personeel).
4. Kies bij **Credit** de rekening waar ze nu op staan: 4930, Bürobedarf (kantoorartikelen).
5. Vul het **Bedrag** in: `100`.
6. Vul een **Reden** in die u over een jaar nog begrijpt: `Inkoopfactuur P-1 was voor een reis`.
7. Klik op **Boeking controleren**. Controleer beide regels.
8. Klik op **Testboeking bevestigen**.

De winst verandert niet. De kosten gaan alleen van de ene regel naar de andere.

Bank, kas, btw, klanten en leveranciers vindt u niet in de twee lijsten. De app houdt deze rekeningen zelf bij, dus corrigeer ze via het document. Weet u niet zeker wat debet is en wat credit, onthoud dan: kosten staan debet. De rekening die de kosten moet krijgen, komt dus debet.

## Een correctieboeking terugdraaien

Maak dezelfde correctieboeking nog een keer, maar wissel de twee rekeningen om. Vul als reden het nummer van de eerste in. De app toont het nummer, bijvoorbeeld `TEST-ADJ-11`, onder het formulier.

## Als er iets misgaat

| Melding | Wat u kunt doen |
| --- | --- |
| **De boekingsperiode is afgesloten.** | De maand is vergrendeld. Gebruik een datum na de vergrendeling. Zie [Een maand afsluiten](month-end.md#iets-in-een-vergrendelde-maand-corrigeren). |
| **Kies twee verschillende rekeningen voor de correctie. Gebruik voor verzamelrekeningen de oorspronkelijke procedure.** | Kies twee verschillende rekeningen. Corrigeer bank, btw, klanten en leveranciers via hun documenten. |
| Een melding dat de rekening wordt bijgehouden in het activaregister | Corrigeer dit in de [lijst van vaste activa](fixed-assets.md). U vindt die pagina onder **Financiën → Jaarafsluiting**, niet onder Boekhouding zoals de melding zegt. |
