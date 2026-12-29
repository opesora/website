# Werken met vreemde valuta

U hebt dit hoofdstuk alleen nodig als u facturen verstuurt, facturen ontvangt of geld aanhoudt in een andere valuta dan de euro. Doet u dat niet, sla het dan over. Er ontbreekt dan niets in uw boekhouding.

Uw boekhouding blijft altijd in euro’s. De app bewaart voor elk document in vreemde valuta twee bedragen: het bedrag in de eigen valuta en de waarde in euro’s. De *wisselkoers* verbindt die twee. De app schrijft die als het vreemde bedrag voor één euro, bijvoorbeeld 1 EUR = 1,2 USD.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Een valuta inschakelen

Alleen de eigenaar kan dit doen.

1. Open **Financiën → Valuta’s**.
2. Klik op **Valuta’s kiezen**.
3. Vink de valuta’s aan die u gebruikt, bijvoorbeeld USD.
4. Ziet u **Koers voor de btw**, lees dan eerst de volgende alinea.
5. Klik op **Opslaan**.

**Koers voor de btw** verschijnt bij een bedrijf in Duitsland. **Maandgemiddelde van het ministerie van Financiën** is de normale keuze. Het Duitse ministerie publiceert één gemiddelde koers per maand, na afloop van de maand. Met **Dagkoers (toestemming van de belastingdienst nodig)** kunt u de koers van de dag gebruiken. Vraag uw adviseur voordat u die kiest.

## Een wisselkoers opslaan

1. Open **Financiën → Valuta’s**.
2. Kies onder **Wisselkoersen** de **Valuta**.
3. Kies de **Bron**, dus waar u de koers hebt gevonden.
4. Vul de dag in, of de maand bij een maandgemiddelde.
5. Vul in hoeveel vreemd geld u voor één euro krijgt, bijvoorbeeld `1,2`.
6. Klik op **Koers opslaan**.

| Bron | Wanneer |
| --- | --- |
| **ECB** | De dagkoers van de Europese Centrale Bank |
| **Maandgemiddelde BMF** | Het maandgemiddelde van het Duitse ministerie van Financiën |
| **Bankkoers** | De koers op uw bankafschrift |
| **Eigen koers** | Elke andere koers |

Met **ECB-koersen van vandaag ophalen** vraagt u de nieuwste koersen op bij de Europese Centrale Bank. De app doet dit alleen als u op de knop klikt. U ziet eerst de koersen. Met **Deze koersen opslaan** bewaart u ze.

Als u een koers later verwijdert of wijzigt, houden documenten die u al hebt uitgereikt de oude koers.

## Een testfactuur in een andere valuta schrijven

In dit voorbeeld werkt Studio Atlas voor Harbor Inc en berekent $ 1.200. Het maandgemiddelde voor november 2026 is 1,2 USD voor één euro. Op de factuur staat geen btw, zodat de getallen eenvoudig blijven.

1. Begin een [nieuwe factuur](invoices.md) en kies de klant. Harbor Inc zit in de Verenigde Staten, dus de app stelt geen btw voor.
2. Kies USD bij **Valuta**.
3. Voer de dienst in met een prijs van `1200` en sla op.
4. Klik op **Testfactuur uitreiken** en controleer de datum.
5. Controleer de koers. De app gebruikt het maandgemiddelde dat u hebt opgeslagen voor de maand waarin het werk is gedaan.
6. Klik op **Boeking controleren**. Onder **In de boekhouding** ziet u € 1.000,00, want 1.200 ÷ 1,2 = 1.000.
7. Klik op **Testboeking bevestigen**.

Betaalt een klant altijd in dezelfde valuta, stel dan bij de gegevens van de klant de **Gebruikelijke valuta** in.

## De betaling vastleggen en het verschil zien

Als de klant betaalt, is de koers veranderd. De $ 1.200 komt als € 960 op uw eurorekening binnen. U had € 1.000 verwacht, dus u hebt € 40 verloren. Dit heet een *koersverlies*. Komt er meer binnen, dan is het een *koerswinst*. In beide gevallen heeft de klant alles betaald.

1. Open de factuur en klik op **Ontvangst vastleggen**.
2. Vul de datum en een referentie in.
3. Het **Brutobedrag** is `1200` in USD.
4. Vul bij **Bedrag op de geldrekening** in wat er in euro’s is binnengekomen: `960`.
5. Klik op **Boeking controleren**.

![De controle: Bank 960 en Koersverliezen 40 debet, Openstaand 1.000 credit](images/currency-receipt.png)

6. Vergelijk de drie regels met uw bankafschrift en klik op **Testboeking bevestigen**.

Op de factuur staat nu niets meer open. De € 40 staat als kosten in uw [winst-en-verliesrekening](reports.md).

Hebt u een bankrekening in dollars, voeg die dan toe onder **Financiën → Geldrekeningen** met de juiste valuta. De app vraagt dan naar de koers van de dag en niet naar een bedrag in euro’s.

## Openstaande bedragen aan het einde van een periode waarderen

U hebt dit alleen nodig als op de dag van uw balans nog een factuur in vreemde valuta openstaat, of als u vreemd geld bezit. De app toont dan wat dit waard is tegen de koers van *die* dag.

In het voorbeeld staat de factuur van $ 1.200 op 30 november nog open. De koers van die dag is 1,25.

1. Open **Financiën → Valuta’s**.
2. Klik op **Openstaande bedragen herwaarderen**.
3. Vul de **Datum** in, hier 30 november 2026.
4. Kies **Bankkoers** en vul `1,25` in.
5. Klik op **Boeking controleren**.

![De controle: de factuur was 1.000 euro waard en is nu 960 waard, met een boeking op 30 november en de tegengestelde boeking op 1 december](images/currency-valuation.png)

6. Klik op **Testboeking bevestigen**.

De factuur telt op 30 november voor € 960. De volgende dag draait de app de boeking terug en staat de factuur weer op € 1.000. Dat is de bedoeling: het echte verschil wordt maar één keer geboekt, namelijk als de klant betaalt. Bankrekeningen in vreemde valuta houden de nieuwe waarde.

Hebt u een fout gemaakt, open dan onder aan de pagina de regel van de herwaardering en klik op **Herwaardering ongedaan maken**. Dit kan alleen bij de laatste herwaardering, en alleen zolang de periode nog open is.

## Wat niet kan in een andere valuta

- Orders met voorraadgoederen, en facturen en inkoopfacturen voor voorraadgoederen, zijn alleen in euro’s.
- Een document heeft één valuta en één koers. Met één betaling kunt u alleen documenten in dezelfde valuta voldoen.
- Rapporten zijn in euro’s.

## Als er iets misgaat

| Melding | Wat u kunt doen |
| --- | --- |
| **Voeg deze valuta eerst toe onder Valuta’s.** | [Schakel de valuta in](#een-valuta-inschakelen). |
| **Voor … is geen maandgemiddelde van … opgeslagen. Voeg het toe onder Valuta’s.** | Sla het gemiddelde op voor de maand waarin het werk is gedaan. Is de maand nog niet voorbij, dan is er nog geen gemiddelde. |
| **Gebruik een koers van deze dag of van de zeven dagen ervoor. Een maandgemiddelde geldt alleen voor documenten.** | Vul voor een betaling of een herwaardering een koers van die dag in. |
| **Handel eerst de openstaande posten in deze valuta af en archiveer de geldrekeningen.** | U kunt een valuta die nog in gebruik is niet uitschakelen. |
