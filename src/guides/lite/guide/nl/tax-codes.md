# Btw-codes instellen en het btw-rapport lezen

Btw is een belasting die u bij uw verkoopprijs optelt en later aan de belastingdienst betaalt. In de app heet dit *verschuldigde btw*. De btw die leveranciers u in rekening brengen, mag u daarvan aftrekken. Die heet *te vorderen btw*.

Een *btw-code* vertelt de app hoe een regel moet worden behandeld: welk tarief geldt, of de regel is vrijgesteld en welke zin op het document hoort. U hebt btw-codes nodig als u btw berekent of met btw inkoopt. Een bedrijf zonder btw-codes typt in elke regel een percentage. Het btw-rapport zet deze regels dan onder **Zonder btw-code**.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Bekijken welke codes u hebt

Open **Instellingen → Btw-codes**. Hebt u in de installatiehulp Duitsland gekozen, dan staan de gebruikelijke Duitse codes er al:

| Code | Waarvoor |
| --- | --- |
| UST19 | Verkopen en inkopen met 19% btw |
| UST7 | Verkopen en inkopen met het verlaagde tarief van 7% |
| FREI | Verkopen die zijn vrijgesteld van btw |
| RC | Werk waarbij de klant de btw verschuldigd is en niet de verkoper. Dit heet *verlegde btw* (reverse charge). |
| EU, EU7 | Goederen verkocht aan of gekocht van een bedrijf in een ander EU-land |
| EUDL | Diensten voor of van een bedrijf in een ander EU-land |
| EXPORT | Goederen verzonden naar een land buiten de EU |
| AUSLAND | Diensten die buiten de EU worden belast |

De app weet niet welke code bij een verkoop past. Twijfelt u, vraag dan uw adviseur voordat u iets anders gebruikt dan de twee gewone tarieven.

## De startcodes laden

Als de lijst leeg is:

1. Klik op **Startcodes laden**. De set hangt af van het land van uw bedrijf onder **Instellingen → Huisstijl**.
2. Verwijder de vinkjes bij de codes die u niet nodig hebt.
3. Vul de ontbrekende tarieven in. Een bedrijf zonder land krijgt algemene codes. Het normale tarief vult u dan zelf in.
4. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

## Een btw-code toevoegen

1. Klik op **Btw-code toevoegen**.
2. Vul een korte **Code** in.
3. Kies de **Behandeling**, bijvoorbeeld **Verlaagd tarief**.
4. Vul het **Tarief (%)** in.
5. Kies bij **Gebruikt voor** verkopen, inkopen of beide.
6. Vul een **Naam** in. Die ziet u als u de code kiest.
7. Moet er een zin op uw documenten staan, vul die dan in bij **Vermelding op documenten**.
8. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

## Een tarief wijzigen

Zodra een document een code gebruikt, ligt het tarief vast. Zo veranderen oude documenten niet. Voor een nieuw tarief:

1. Klik naast de oude code op **Bewerken** en vul de laatste dag in bij **Geldig tot en met**. Sla dit op.
2. Voeg een nieuwe code toe met het nieuwe tarief en de eerste dag bij **Geldig vanaf**.

**Archiveren** haalt een code uit de lijsten. Oude documenten houden de code.

## Een btw-code gebruiken

- Op een factuur of offerte kiest u de **Btw-code** in elke regel.
- Bij een inkoopfactuur kiest u de **Btw-code** in het formulier. Neem het tarief dat op de factuur staat.

### Hoe de app de btw kiest

Voor een nieuwe regel of inkoopfactuur stelt de app de eerste mogelijkheid uit deze lijst voor die er is:

1. de **Gebruikelijke btw-behandeling** van de klant of leverancier
2. de btw van de dienst of het product
3. het algemene tarief, bijvoorbeeld UST19 in een Duits bedrijf

In twee gevallen is er geen voorstel en is de btw 0%. Het eerste: de klant of leverancier zit in een ander land of betaalt meestal in een andere valuta, en heeft geen gebruikelijke btw-behandeling. Het tweede: uw lijst heeft meer dan één code voor het algemene tarief. Als u [geen btw berekent](#de-kleineondernemersregeling-gebruiken), beginnen uw verkopen altijd met 0%.

*Controleer het voorstel altijd.* Kiest u een andere klant, dan past de btw die u niet zelf hebt gewijzigd zich aan de nieuwe klant aan. Opgeslagen regels houden hun btw.

Deze twee boekingen kunt u uitproberen in een Duits bedrijf:

1. Reik een testfactuur van € 1.000 uit met UST19 en datum 10 november 2026. De app telt er € 190 bij op. De klant is u € 1.190 schuldig. Zie [Een testfactuur schrijven en corrigeren](invoices.md).
2. Leg een inkoopfactuur van € 100 vast met UST19 en datum 12 november 2026. De btw is € 19 en u moet € 119 betalen. Zie [Inkoopfacturen en uitgaven vastleggen](bills.md).

## Het btw-rapport lezen

Het rapport telt een maand, een kwartaal of een jaar op.

1. Open **Financiën → Rapporten → Btw-rapport**.
2. Kies bij **Periode** de optie **Kwartaal**.
3. Klik op **Vorige** of **Volgende** totdat u de juiste datums ziet.

![Het btw-rapport van het kwartaal: 190 verschuldigde btw, 19 te vorderen btw, 171 te betalen en geen verschil met het grootboek](images/vat-report.png)

| Regel | In het voorbeeld | Betekenis |
| --- | --- | --- |
| **Totaal verschuldigde btw** | € 190 | Btw op uw verkopen |
| **Totaal te vorderen btw** | € 19 | Btw die leveranciers u in rekening hebben gebracht |
| **Te betalen** | € 171 | Wat overblijft: € 190 − € 19 |

Is de te vorderen btw hoger, dan heet de laatste regel **Terug te ontvangen**.

Klik op een btw-code om de documenten achter het bedrag te zien. Met de knoppen CSV en XLSX slaat u het rapport op als bestand.

Onderaan vergelijkt de app het rapport met uw boekhouding. Daar hoort te staan: **Het rapport komt overeen met de btw-rekeningen.** Ziet u een verschil, zoek dan de oorzaak voordat u de cijfers gebruikt, of vraag uw accountant.

Dit is geen btw-aangifte. Voor Duitsland toont [De cijfers voor de btw-aangifte lezen](vat-return.md) dezelfde bedragen per regel van het officiële formulier.

## De kleineondernemersregeling gebruiken

Sommige kleine bedrijven berekenen geen btw. In Duitsland heet zo’n bedrijf een *Kleinunternehmer*. Uw adviseur of de belastingdienst kan u vertellen of dit voor u geldt. De app controleert dat niet en houdt uw omzetgrens niet in de gaten.

1. Klik op de pagina **Btw-codes** op **Regeling inschakelen**.
2. Controleer de zin voor uw documenten bij **Vermelding op documenten**.
3. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

Vanaf nu hebben nieuwe verkoopdocumenten 0% btw en staat de vermelding erop. De btw op uw inkopen wordt niet meer afgetrokken, maar hoort bij de kosten: een inkoopfactuur van € 100 plus € 19 btw kost u € 119.

Met **Regeling uitschakelen** draait u dit terug. Bestaande documenten veranderen niet.

## Wijzigen wanneer de btw op verkopen verschuldigd is

Dit onderdeel verschijnt alleen bij een bedrijf in Duitsland. Normaal bent u de btw verschuldigd zodra u de factuur uitreikt, ook als de klant nog niet heeft betaald. Sommige bedrijven mogen wachten totdat klanten betalen. Daarvoor is toestemming van de Duitse belastingdienst (Finanzamt) nodig.

1. Klik bij **Wanneer de btw op verkopen verschuldigd is** op **Moment van btw-heffing wijzigen**.
2. Kies **Als klanten betalen**.
3. Vul de eerste dag in bij **Voor leveringen vanaf**. Dit moet de eerste dag van een maand zijn.
4. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

Het btw-rapport toont de btw dan in de periode van de betaling. Bij **Nog niet verschuldigde btw op verkopen, aan het einde van de periode** ziet u wat nog openstaat.

## Maar een deel van de btw op inkopen aftrekken

Ook dit onderdeel verschijnt alleen bij een bedrijf in Duitsland. U hebt het alleen nodig als sommige van uw verkopen zijn vrijgesteld van btw en andere niet. Van de btw op kosten die voor beide zijn, mag u dan maar een deel aftrekken. Vraag uw adviseur naar het percentage.

Klik bij **Gemengd gebruik van inkopen** op **Gebruikelijk deel instellen** en vul het percentage in. Nieuwe inkoopfacturen stellen het voor. U kunt het per inkoopfactuur wijzigen.

## Als er iets misgaat

| Melding | Wat u kunt doen |
| --- | --- |
| **Btw-code … is niet geldig op de documentdatum. Kies een andere code of wijzig de datum.** | Kijk bij de code naar **Geldig vanaf** en **Geldig tot en met**. |
| **Documenten gebruiken btw-code …. Geef de code een einddatum en voeg een nieuwe code toe.** | Volg [Een tarief wijzigen](#een-tarief-wijzigen). |
| **De kleineondernemersregeling staat aan. Gebruik 0 procent op verkoopdocumenten.** | Zet het tarief op 0 of schakel de regeling uit. |
| **Begin op de eerste dag van een maand. Er mag nog geen factuur zijn voor leveringen vanaf die dag.** | Kies een latere maand. |
