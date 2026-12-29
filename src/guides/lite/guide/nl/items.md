# Diensten en producten bijhouden

Een catalogus scheelt typewerk. U voert een dienst of product één keer in, met de eenheid, de prijs en de btw. In een offerte hoeft u die alleen nog te kiezen.

Studio Atlas met voorbeeldgegevens heeft al drie diensten: advies, inrichting en ondersteuning.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Een dienst toevoegen

Het voorbeeld is een teamworkshop voor € 600 per dag.

1. Open **Stamgegevens → Diensten** en klik op **Nieuw**.
2. Vul een **Code** in, bijvoorbeeld `WORKSHOP`. U kunt de code later niet wijzigen.
3. Vul de **Naam** in, bijvoorbeeld `Team workshop`. Deze tekst staat op offertes en facturen.
4. Vul de **Eenheid** in als code. Voor een dag is dat `DAY`. In de tabel hieronder staan de gebruikelijke codes.
5. Vul de **Prijs** zonder btw in, bijvoorbeeld `600`.
6. Kies een **Standaard-btw-code**, bijvoorbeeld die voor het algemene Duitse btw-tarief. Gebruikt u geen btw-codes, vul dan het **Standaard-btw-tarief %** in.
7. Klik op **Opslaan**.

![Het formulier van een dienst met code, naam, eenheid en prijs](images/item-form.png)

*Kies zelf de btw voor alles waarvoor het algemene tarief niet geldt.* Laat u het veld leeg, dan krijgt een nieuwe regel het algemene tarief, zoals bij de drie diensten van de voorbeeldgegevens. Lees ook [hoe de app de btw kiest](tax-codes.md#hoe-de-app-de-btw-kiest).

| Eenheid | Code |
| --- | --- |
| Uur | `HUR` |
| Dag | `DAY` |
| Maand | `MON` |
| Vaste prijs voor de hele klus | `LS` |
| Stuk | `H87` |
| Kilogram | `KGM` |

De app gebruikt deze codes omdat e-facturen ze nodig hebben. Vult u een ander woord in, dan toont de app de codes die mogelijk zijn.

## Een product toevoegen

Doe hetzelfde en kies het **Artikeltype**:

- **Dienst**: werk dat u doet.
- **Artikel zonder voorraadbeheer**: goederen die u voor één klus koopt en niet bewaart.
- **Voorraadartikel**: goederen die u op voorraad hebt.

Het type houdt geen aantallen bij. Wilt u weten hoeveel stuks u hebt, [voeg dan ook een voorraadartikel toe](stock.md#een-voorraadartikel-toevoegen).

**Kostprijs per eenheid** is wat het artikel u kost. Dit bedrag wordt niet afgedrukt. De app gebruikt het om bij een offerte de marge te tonen. Dat is het deel van de prijs dat na deze kosten overblijft.

## Eén klant een speciale prijs geven

Lindenhof Bakery betaalt € 550 in plaats van € 600 voor de workshop.

1. Klik in de rij van de dienst op **Bewerken**.
2. Klik op **Klantprijs toevoegen**.
3. Kies de klant en vul de prijs in.
4. Klik op **Opslaan**.

De app gebruikt deze prijs als u de dienst toevoegt aan een document voor die klant. Alle andere klanten krijgen de gewone prijs.

## Een prijs wijzigen

Klik in de rij van de dienst op **Bewerken**, wijzig de prijs en klik op **Opslaan**. Bestaande offertes en facturen houden hun oude prijs. Bewerkt u een concept met deze dienst, dan vraagt de app of u de oude prijs wilt houden of de nieuwe wilt gebruiken.

## Artikelen indelen in categorieën

1. Open **Stamgegevens → Diensten** en open boven de lijst **Categorieën**.
2. Klik op **Categorie toevoegen**, vul een code en een naam in en klik op **Categorieën opslaan**.
3. Klik in de rij van een dienst op **Bewerken** en kies de **Categorie**.

U kunt een categorie alleen verwijderen als geen enkel artikel die gebruikt.

## Iets niet meer verkopen

Klik in de rij van de dienst op **Bewerken**, vink **Gearchiveerd: niet tonen bij nieuwe regels** aan en klik op **Opslaan**. U kunt de dienst niet meer kiezen voor nieuwe regels. Oude documenten veranderen niet.

## Een prijslijst importeren

Dit werkt net als [het importeren van klanten](customers-suppliers.md#een-lijst-importeren): klik in de lijst met diensten op **Importeren**, sla het voorbeeldbestand op en vul het in. Klik eerst op **Voorbeeld** en pas daarna op **Toepassen**.

## Volgende stap

[Stel uw documenten in](document-setup.md) met uw adres en logo, of ga meteen naar [uw eerste offerte](quotes.md).
