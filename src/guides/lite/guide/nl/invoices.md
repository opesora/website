# Een factuur schrijven en corrigeren

In uw eigen bedrijf krijgt een factuur het volgende nummer uit uw eigen reeks, bijvoorbeeld `F-0001`, en kunt u de factuur naar uw klant sturen. In een oefenbedrijf en in het voorbeeldbedrijf begint het nummer met `TEST-INV` en staat op het scherm **Testadministratie · Nummers met TEST**. *Stuur geen factuur met een `TEST-`-nummer naar een klant.*

De afbeeldingen en stappen komen uit een oefenbedrijf. In uw eigen bedrijf heten twee knoppen anders: **Factuur uitreiken** en **Boeking bevestigen**.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

Een factuur maakt u in twee stappen. Een *concept* is vrijblijvend: u kunt het wijzigen of laten liggen. Als u de factuur *uitreikt*, krijgt die een nummer en komt die in uw boekhouding. Daarna kunt u de factuur niet meer wijzigen, alleen nog corrigeren met een ander document. Een boekhouding werkt zo, zodat niemand ongemerkt iets kan veranderen.

## Uw eerste echte factuur voorbereiden

1. Vul onder **Instellingen → Huisstijl** uw naam, uw adres en uw belastingnummer of btw-id in. Vul daar in Duitsland ook contactpersoon, telefoon, e-mail en IBAN in, want de [e-factuur](e-invoices.md) heeft die nodig.
2. Open **Instellingen → Beschikbaarheid per land**. Bij **Volgend nummer** staat het nummer dat de volgende factuur krijgt. Tot de eerste factuur kunt u de reeksen wijzigen.
3. Vul bij de klant het volledige adres in.
4. Reik één factuur uit, sla de pdf op en lees elke regel. Vraag uw adviseur of er iets ontbreekt voordat u de factuur verstuurt.

Vindt u na het uitreiken een fout, [annuleer dan de factuur](#de-hele-factuur-annuleren). De app verwijdert geen nummer en gebruikt geen nummer twee keer.

## Een conceptfactuur maken

Er zijn twee manieren.

*Vanuit een order.* Open de order en klik op **Conceptfactuur maken**. Alle regels komen uit de geaccepteerde [offerte](quotes.md).

*Zonder offerte.*

1. Open **Verkoop → Facturen** en klik op **Nieuwe factuur**.
2. Kies de **Klant**.
3. Voeg de regels toe met **Toevoegen uit stamgegevens** of **Regel toevoegen**, net als bij een offerte.
4. Controleer bij elke regel de btw en klik op **Opslaan**.

Kunt u niet zonder offerte beginnen, dan is een offerte verplicht volgens uw [workflow](document-setup.md#bepalen-welke-stappen-een-document-moet-doorlopen).

## De testfactuur uitreiken

1. Open het concept en controleer elke regel. Dit is het laatste moment waarop u op **Bewerken** kunt klikken.
2. Klik op **Testfactuur uitreiken**.
3. Controleer de **Factuurdatum**.
4. Laat **Soort factuur** staan zoals het is als het werk klaar is.
5. Vul bij **Dienst verricht op** de dag in waarop u het werk hebt afgerond.
6. Controleer de **Vervaldatum**. Die volgt uit de betalingstermijn van de klant.
7. Vul een **Referentie** in, bijvoorbeeld uw opdrachtnummer `JOB-004`.
8. Klik op **Boeking controleren**.

![De boeking voordat u bevestigt: klant, datums, drie rekeningen en het totaal](images/invoice-review.png)

Nu ziet u wat er in uw boekhouding komt. *Debet* en *credit* zijn de twee kanten van elke boeking. De totalen zijn altijd gelijk. In het voorbeeld is de klant u € 1.558,90 schuldig. Daarvan is € 1.310,00 uw omzet en € 248,90 btw.

9. Kloppen de klant, de datums en het totaal, klik dan op **Testboeking bevestigen**. Zo niet, klik dan op **Bewerken**.

De factuur heeft nu een nummer, bijvoorbeeld `TEST-INV-00001`. De app maakt vanzelf de pdf. U vindt die onder **PDF-geschiedenis**.

De datums moeten elkaar opvolgen. De factuurdatum mag niet vóór de datum van het concept of van de laatste factuur liggen, en de vervaldatum niet vóór de factuurdatum. Anders ziet u de Engelse melding *Check completion, issue and due dates.*

Vraagt u geld voordat u het werk doet, kies dan *Voorschotfactuur* bij **Soort factuur**. De eindfactuur trekt dat bedrag er later af.

## Noteren hoe u de factuur hebt bezorgd

De app verstuurt niets. Hebt u de pdf aan iemand gegeven, dan kunt u dat opschrijven.

1. Klik in de **PDF-geschiedenis** onder de factuur op **Verzending vastleggen**.
2. Kies de datum en hoe u de factuur hebt bezorgd, bijvoorbeeld per e-mail.
3. Klik op **Verzending opslaan**.

## Geld van de klant vastleggen

1. Open de factuur via **Verkoop → Facturen**.
2. Klik op **Ontvangst vastleggen**.
3. Controleer de **Datum** en vul een **Referentie** in, bijvoorbeeld de tekst op uw bankafschrift.
4. Kies de **Rekening**: bank of kas.
5. Controleer het **Brutobedrag**. Het openstaande bedrag is al ingevuld. *Bruto* betekent inclusief btw.
6. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

**Openstaand** toont wat de klant nog moet betalen. Staat er nul, dan is de factuur voldaan.

![Een uitgereikte testfactuur na een ontvangst van 1.000 euro, met het openstaande bedrag en de knoppen voor correcties](images/invoice-open.png)

### De klant betaalt maar een deel

Vul het bedrag in dat u hebt ontvangen. In het voorbeeld betaalt Lindenhof Bakery € 1.000,00 en blijft € 558,90 openstaan. Leg de rest op dezelfde manier vast als die binnenkomt.

### De klant betaalt te veel

Vul het volledige bedrag in dat u hebt ontvangen. Wat te veel is, wordt **Tegoed van klant**. Dat geld bent u de klant schuldig. Daarna:

- klikt u op **Terugbetaling** als u het terugstuurt, of
- klikt u op **Tegoed verrekenen** om het te gebruiken voor een andere openstaande factuur van dezelfde klant.

Komt één betaling deels contant en deels via de bank binnen, vink dan **Ontvangst splitsen** aan.

Leg dezelfde betaling niet nog een keer vast als u [uw bankafschrift importeert](bank.md). Daar koppelt u de betaling alleen.

## Een fout corrigeren

Bepaal eerst wat er fout is.

| Wat er is gebeurd | Wat u kunt doen |
| --- | --- |
| Het concept is fout | Klik op **Bewerken**. Er is nog niets geboekt. |
| De hele factuur is fout, bijvoorbeeld de verkeerde klant | [Annuleer de factuur](#de-hele-factuur-annuleren) en reik een nieuwe uit. |
| De prijs of het aantal is te hoog, of u geeft geld terug | [Schrijf een creditnota](#een-creditnota-schrijven). |
| U hebt te weinig berekend | Schrijf een tweede factuur voor het verschil. |
| Een ontvangst heeft het verkeerde bedrag of hoort bij een andere factuur | [Boek de ontvangst terug](#een-ontvangst-terugboeken). |

U verwijdert nooit iets. De correctie staat naast de fout, zodat iedereen later kan zien wat er is gebeurd.

### De hele factuur annuleren

1. Open de factuur en klik op **Factuur annuleren**.
2. Vul een **Referentie** en een **Reden** in, bijvoorbeeld `Wrong customer`.
3. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

De app maakt een annuleringsfactuur met een eigen nummer en een eigen pdf. De oude factuur blijft in de lijst staan, zonder openstaand bedrag.

Wilt u de factuur opnieuw schrijven, klik dan op **Als nieuw concept opnieuw opstellen**. U krijgt een nieuw concept met dezelfde regels. Klik op **Bewerken**, verbeter het concept en reik de factuur uit.

Een factuur waar al een creditnota bij hoort, kunt u niet annuleren. Crediteer dan de rest. Heeft de klant al betaald, dan wordt het geld **Tegoed van klant**. Betaal het terug met **Terugbetaling** of gebruik het voor de nieuwe factuur met **Tegoed verrekenen**.

### Een creditnota schrijven

Een creditnota verlaagt één regel van een factuur.

1. Open de factuur en klik op **Creditnota**.
2. Kies de **Bronregel**.
3. Vul een **Referentie** en de **Reden** in.
4. Vul het **Brutobedrag** in dat eraf gaat, inclusief btw. Voor € 95,00 netto en 19% btw vult u `113,05` in.
5. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

De app verlaagt de btw met het juiste deel en maakt een pdf met een nummer zoals `TEST-CN-00001`. Herhaal de stappen voor een andere regel. Heeft de klant alles al betaald, dan wordt het bedrag een tegoed van de klant.

### Een ontvangst terugboeken

1. Open de factuur en klik op **Ontvangst terugboeken**.
2. Kies de ontvangst en vul een **Referentie** in.
3. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

Het bedrag staat weer open. Leg de ontvangst nu goed vast.

U kunt alleen de nieuwste boeking van een factuur terugboeken. Hebt u na de ontvangst een creditnota geschreven, dan is de knop **Ontvangst terugboeken** er niet meer.

## Volgende stap

- [Zie wie u geld schuldig is](reminders.md).
- [Koppel de betaling aan uw bankafschrift](bank.md).
