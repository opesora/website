# Goederen kopen, opslaan en verkopen

Dit onderdeel is voor u als u goederen bewaart en wilt weten hoeveel u er hebt. Koopt u iets alleen voor één klus, dan hebt u dit niet nodig. Een [inkoopfactuur](bills.md) is dan genoeg.

Het is een eenvoudige voorraad om mee te testen: alleen hele stuks, één opslagplaats en één vaste kostprijs per artikel. In een order staat maar één artikel. Voor drie verschillende artikelen maakt u drie orders.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

Ziet u **Voorraad** niet in het menu, klik dan op **Meer activiteiten** of [laat de module tonen](find-your-way.md#alleen-tonen-wat-u-nodig-hebt).

## Zo werkt het

| Stap | Inkopen | Verkopen |
| --- | --- | --- |
| 1. U maakt een afspraak | Inkooporder | Verkooporder |
| 2. De goederen komen of gaan | **Goederen ontvangen** | **Goederen leveren** |
| 3. Het papier volgt | **Inkoopfactuur koppelen** | **Geleverde eenheden factureren** |

Alleen stap 2 verandert het aantal stuks. Klik in elk formulier op **Voorbeeld**, controleer het resultaat en klik op **Bevestigen**.

## Een voorraadartikel toevoegen

1. Open **Voorraad → Voorraadniveaus** en klik op **Nieuw artikel**.
2. Vul een eigen **Referentie** in, bijvoorbeeld `ST-1`.
3. Vul een **Code** en een **Naam** in, bijvoorbeeld `LAMP` en `Desk lamp`.
4. Vul de **Vaste kostprijs per eenheid** in. Dat is wat één stuk u kost. *U kunt dit bedrag later niet wijzigen*, en elke inkoop moet deze prijs hebben.
5. Vul bij **Bestelpunt** in bij welk aantal u wilt bijkopen. De lijst toont dan **Bijbestellen**.
6. Klik op **Voorbeeld** en **Bevestigen**.

Het nieuwe artikel heeft nul stuks. Hebt u er al een paar, open dan het artikel en klik op **Voorraadtelling**. Vul een **Referentie**, het aantal stuks en de reden in.

## Goederen kopen

1. Open **Voorraad → Inkooporders** en klik op **Nieuwe order**.
2. Vul een **Referentie** in, kies de **Leverancier** en het artikel en vul het aantal in. Bevestig.
3. Komen de goederen binnen, open dan de order en klik op **Goederen ontvangen**. Vul in hoeveel er zijn gekomen en schrijf het nummer van de pakbon bij **Bewijs**. Bevestig.
4. Komt de factuur, klik dan op **Inkoopfactuur koppelen**. Vul het factuurnummer in, controleer de **Btw-code** en kies de factuur als **Oorspronkelijk bestand**. Bevestig.

![Een inkooporder: tien lampen besteld, zes ontvangen en nog vier te gaan](images/purchase-order.png)

U kunt de goederen in delen ontvangen. **Resterend** toont wat er nog ontbreekt. Komt de rest nooit meer, klik dan op **Restant annuleren**.

Voer dezelfde factuur niet nog eens in onder **Inkoop**. De app heeft die al geboekt. Klik in de order op het factuurnummer om [de betaling vast te leggen](bills.md#een-betaling-vastleggen).

## Goederen verkopen

1. Open **Voorraad → Verkooporders** en klik op **Nieuwe order**.
2. Vul een **Referentie** in, kies de **Klant** en het artikel en vul het aantal en de prijs zonder btw in. Bevestig.
3. Geeft u de goederen mee, klik dan op **Goederen leveren** en vul het bewijs in, bijvoorbeeld `Signed delivery note`. Bevestig.
4. Klik op **Geleverde eenheden factureren**, controleer de **Btw-code** en bevestig.

De testfactuur krijgt het volgende nummer. Klik erop om de factuur te openen, de pdf af te drukken en [de ontvangst vast te leggen](invoices.md#geld-van-de-klant-vastleggen).

In beide formulieren stelt de app een btw-code voor. Controleer die. Lees ook [hoe de app de btw kiest](tax-codes.md#hoe-de-app-de-btw-kiest).

## Goederen terugnemen

1. Open de order en klik op **Goederen retourneren**.
2. Kies de factuur die bij de goederen hoort, vul het aantal en de **Reden** in en bevestig.

De app past de voorraad aan en maakt in dezelfde stap de creditering. Doe dit alleen voor goederen die u weer kunt verkopen. Schrijf er geen aparte creditnota voor.

## Uw voorraad tellen

1. Open **Voorraad → Voorraadniveaus** en klik op de code van het artikel.
2. Klik op **Voorraadtelling** en vul een **Referentie**, het getelde aantal en de **Reden** in.
3. Klik op **Voorbeeld**. U ziet het verschil en de waarde ervan. Klik op **Bevestigen**.

## Als er iets misgaat

| U ziet | Wat u kunt doen |
| --- | --- |
| *De inkoopprijs wijkt af van de vaste kostprijs. Gebruik de vaste kostprijs.* | De app kan niet voor een andere prijs inkopen. Maak voor de nieuwe prijs een nieuw artikel met een nieuwe code. |
| *Onvoldoende voorraad of voorraadlimiet overschreden.* | U wilt meer stuks leveren dan u hebt. Leg eerst de ontvangst van de goederen vast of tel opnieuw. |
| *Gebruik voor deze order en de voorraadmutaties datums in de juiste volgorde.* | De datum ligt vóór de laatste mutatie van dit artikel. Kies een latere datum. |
| *Selecteer een bedrijf en vul een unieke voorraadreferentie in.* | U hebt deze **Referentie** al gebruikt, of het veld is leeg. |
| Er is geen leverancier of klant om te kiezen | [Voeg er eerst een toe](customers-suppliers.md). |
