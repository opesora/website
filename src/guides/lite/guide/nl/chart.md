# Een rekeningschema kiezen

Op een *rekening* staat alles van één soort bij elkaar: het geld op de bank, de kosten van kantoorartikelen, de verkopen. Een *rekeningschema* is de genummerde lijst van alle rekeningen. U hoeft de nummers niet te kennen. De app kiest zelf de rekening voor elke testfactuur, inkoopfactuur en betaling.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Bepalen of u er een nodig hebt

| Uw bedrijf | Wat u kunt doen |
| --- | --- |
| Het is niet in Duitsland gevestigd | Niets. De app gebruikt rekeningen met gewone namen, zoals Bank, Verkoop en Kantoorkosten. Ga verder met [uw beginsaldi](#uw-beginsaldi-invoeren). |
| Het is in Duitsland gevestigd en u wilt alleen offertes, testfacturen en inkoopfacturen uitproberen | Nog niets. U kunt later een schema kiezen. |
| Het is in Duitsland gevestigd en u wilt de balans in de Duitse vorm, een lijst van vaste activa of overlopende posten | Kies een rekeningschema. |

De app bevat de twee gebruikelijke Duitse schema’s, SKR03 en SKR04. Ze bevatten grotendeels dezelfde rekeningen onder andere nummers. Geen van beide is beter. Vraag uw belastingadviseur met welk schema die werkt en neem dat.

## SKR03 of SKR04 kiezen

Dit kan in [stap 1 van de installatiehulp](create-business.md#stap-1-beschrijf-uw-bedrijf) of later:

1. Open **Instellingen → Rekeningschema**.
2. Kies het **Rekeningschema**.
3. Laat **Aantal cijfers van een grootboekrekening** op 4 staan, tenzij uw adviseur een ander aantal noemt.
4. Klik op **Gebruik** met de naam van het schema.
5. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

*U kiest het schema één keer.* De app kan het later niet vervangen. Hebt u het verkeerde gekozen, maak dan een nieuw bedrijf aan.

Heeft uw bedrijf al boekingen, dan ziet u hoeveel het er zijn. Ze blijven zoals ze zijn en staan voortaan onder de nieuwe nummers.

## Zien welke rekening waarvoor wordt gebruikt

De tabel **Rekeningen voor automatische boekingen** toont de rekening achter elke soort boeking. Bij SKR03 komen testfacturen met 19% btw bijvoorbeeld op rekening 8400, en het geld op uw bank staat op rekening 1200.

Zo gebruikt u een andere rekening:

1. Klik in de regel op **Bewerken**.
2. Kies de **Rekening**.
3. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

Dit kan alleen zolang er nog niets op de rekening is geboekt. Daarna ziet u **In gebruik**.

## Een rekening toevoegen, hernoemen of verbergen

Onder die tabel staat de lijst **Rekeningen**. Typ een nummer of een woord bij **Zoeken** om een rekening te vinden.

- *Toevoegen:* Klik op **Rekening toevoegen**. Vul een **Rekeningnummer** en een **Naam** in en kies een **Vergelijkbare rekening**. De nieuwe rekening staat in de rapporten op dezelfde regel als de vergelijkbare rekening.
- *Hernoemen:* Klik naast de rekening op **Bewerken** en vul uw **Eigen naam** in.
- *Verbergen:* Klik op **Bewerken** en vink **Deze rekening verbergen** aan. Dit kan alleen bij een rekening zonder boekingen.

Klik elke keer op **Wijziging controleren** en **Wijziging opslaan**. De app verwijdert nooit een rekening.

## Balans of kasbasis kiezen

Boven aan de pagina staat de **Winstbepaling**, de manier waarop uw winst wordt berekend.

- **Balans** betekent: een testfactuur telt op de factuurdatum als opbrengst, ook als nog niemand heeft betaald.
- **Kasbasis (EÜR)** betekent: opbrengsten en kosten tellen op de dag waarop het geld wordt ontvangen of betaald.

De kasbasis is er alleen voor eenmanszaken en freelancers. De app leidt dit af uit de rechtsvorm onder **Instellingen → Huisstijl**. De methode geldt voor een heel jaar. U kiest de methode voordat u in dat jaar iets boekt. Vraag uw adviseur welke voor u geldt.

Een bedrijf op kasbasis heeft in het menu geen balans, geen winst-en-verliesrekening en geen overlopende posten. In plaats daarvan is er [een ander jaaroverzicht](cash-basis.md).

## Uw beginsaldi invoeren

*Beginsaldi* zijn wat u al had en nog moest betalen op de dag dat u met de app begint: geld, apparatuur, onbetaalde facturen, schulden. U hebt ze alleen nodig als uw bedrijf al bestond. Probeert u een nieuw bedrijf uit, sla dit dan over.

Doe dit als eerste, vóór al het andere onder **Financiën**. Zodra het bedrijf een boeking, een geïmporteerde bankregel of een kastelling heeft, accepteert de app geen beginsaldi meer. Alleen de eigenaar kan ze invoeren.

In dit voorbeeld begint Studio Atlas op 1 november met € 1.000 op de bank, die de eigenaar heeft gestort. Hiervoor is een rekeningschema nodig.

1. Open **Financiën → Importeren**.
2. Kies **Beginsaldi** onder **Importeren**.
3. Vul de **Overgangsdatum** in. Dit is de eerste dag van uw boekhouding in de app, hier 1 november 2026.
4. Kies in de eerste rij rekening `1200` en vul `1000` in onder **Debet**.
5. Kies in de tweede rij rekening `0800` en vul `1000` in onder **Credit**.
6. Controleer of het **Verschil** € 0,00 is. Klik dan op **Boeking controleren**.
7. Vergelijk de bedragen en klik op **Testboeking bevestigen**.

![Het formulier voor de beginsaldi: Bank met 1.000 debet, het gestorte kapitaal (Gezeichnetes Kapital) met 1.000 credit, verschil nul](images/chart-opening.png)

*Debet* is de linkerkant van een rekening en *credit* de rechterkant. Voor een beginsaldo hoeft u maar één ding te onthouden: wat u *hebt*, komt debet. Wat u *schuldig bent* of wat van de eigenaar is, komt credit. Beide kanten moeten samen hetzelfde bedrag opleveren. Is dat niet zo, dan ontbreekt er iets.

Voer onbetaalde verkoopfacturen en inkoopfacturen één voor één in. Kies de rekening voor debiteuren (geld dat u nog krijgt) of crediteuren (geld dat u nog moet betalen). Kies daarna in dezelfde rij de klant of leverancier en vul de referentie en de vervaldatum in. Zo kunt u de betaling later koppelen. Een rij met **Controletotaal** vergelijkt alleen de som.

Heeft uw bedrijf geen rekeningschema of hebt u een lange lijst, importeer dan een bestand. [Een bestand voor import voorbereiden](import-formats.md) legt de kolommen uit.

## Als er iets misgaat

| Melding | Wat u kunt doen |
| --- | --- |
| **Dit bedrijf heeft al een rekeningschema. Het kan niet worden vervangen.** | Houd het schema of begin een nieuw bedrijf. |
| **Rekening … heeft boekingen of een vast gebruik. Nummer, gebruik en zichtbaarheid blijven ongewijzigd.** | Voeg een nieuwe rekening toe en gebruik die vanaf nu. |
| **Kies SKR03 of SKR04 en een rekeninglengte van 4 tot en met 8.** | Corrigeer het aantal cijfers. |
