# Werken met werkbonnen

Een werkbon is voor een klus waarbij u één soort onderdeel uit uw voorraad gebruikt en uw arbeid erbij rekent. De werkbon is gemaakt voor een werkplaats die voertuigen repareert en vraagt daarom om een voertuig. Gebruik voor advies en andere diensten zonder onderdelen liever [offertes](quotes.md) of [projecten](projects.md).

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

U hebt een klant nodig en minstens één [voorraadartikel](stock.md#een-voorraadartikel-toevoegen) waarvan u stuks op voorraad hebt.

## Een klus van begin tot eind

1. Open **Voorraad → Werkbonnen** en klik op **Nieuwe order**.
2. Vul een **Referentie** in, bijvoorbeeld `J-1`. Kies de **Klant** en het onderdeel.
3. Vul bij **Voertuig** het kenteken in, en daarna het aantal en de prijs van één onderdeel zonder btw.
4. Klik op **Voorbeeld** en **Bevestigen**. Er is nog niets uit uw voorraad gegaan.
5. Pakt u het onderdeel, klik dan op **Onderdelen uitgeven**. Schrijf bij **Bewijs** wat u hebt gedaan, bijvoorbeeld `Fitted`. Bevestig.
6. Is de klus klaar, klik dan op **Opdracht voltooien**. Vul de **Arbeidskosten** in als één bedrag zonder btw, bijvoorbeeld `80`, en het bewijs, bijvoorbeeld `Tested`. Bevestig.
7. Klik op **Geleverde eenheden factureren**. Controleer de **Btw-code**. Bevestig.

![Een voltooide werkbon met één onderdeel, de arbeidskosten en de factuur](images/job-card.png)

Op de factuur staan het onderdeel en de arbeid. Klik op het nummer om de factuur te openen en [de ontvangst vast te leggen](invoices.md#geld-van-de-klant-vastleggen).

**Marge vóór loonkosten** toont wat er overblijft na aftrek van de kosten van het onderdeel. Wat uw eigen tijd kost, telt niet mee.

## Grenzen en correcties

- Een werkbon heeft één soort onderdeel. Hebt u er twee nodig, maak dan een tweede werkbon of gebruik een gewone factuur.
- Hebt u niet alle onderdelen nodig, klik dan op **Restant annuleren** voordat u de opdracht voltooit.
- Was de prijs te hoog, open dan de factuur en [schrijf een creditnota](invoices.md#een-creditnota-schrijven). De voorraad verandert niet.
- Een onderdeel dat al is ingebouwd, kunt u niet retourneren.
