# Een bestand voor import voorbereiden

Met één Excel-bestand brengt u klanten, leveranciers, diensten en openstaande bedragen over naar een nieuw bedrijf.

## Het startbestand invullen

1. Kies in de [installatiehulp](create-business.md#stap-2-kies-hoe-u-begint) **Eén Excel-bestand invullen** en klik op **Excel-sjabloon opslaan**.
2. Vul de werkbladen in die u nodig hebt. Laat de koppen in de eerste rij staan.
3. Kies het bestand in de installatiehulp. De app controleert alles en toont het resultaat voordat er iets wordt aangemaakt.

| Werkblad | Dit moet u invullen | Dit mag u invullen |
| --- | --- | --- |
| Customers (klanten) | `code`, `name` | Adres, btw-id, contactpersoon, betalingsdagen |
| Suppliers (leveranciers) | `code`, `name` | Hetzelfde, en ook `iban` en `bic` |
| Services (diensten) | `code`, `name`, `unit`, `price` | Btw-tarief, inkoopprijs, categorie, namen in andere talen, streepjescode |
| Opening balances (beginsaldi) | `account`, `amount` | Bij openstaande facturen ook `party`, `reference` en `due` |

## Invullen wat nog openstaat

Eén rij op het werkblad Opening balances is één bedrag op de dag waarop u begint:

- `bank` en `cash`: wat er op de bankrekening en in de kas staat.
- `receivable`: een factuur die een klant nog niet heeft betaald. `party` is de code van de klant, `reference` uw oude factuurnummer, `due` de vervaldatum.
- `payable`: een inkoopfactuur die u nog niet hebt betaald, met de code van de leverancier. Een gewoon bedrag is genoeg.
- `equity`: dit mag u weglaten. De app berekent het verschil.

Van een openstaande factuur komt alleen het totaalbedrag mee. De app weet niet hoeveel btw erin zit. Controleer dat als de klant betaalt.

## Waarden zo schrijven dat de app ze begrijpt

- *Datums:* jaar, maand, dag, bijvoorbeeld `2026-12-31`.
- *Codes:* als tekst. Een code zoals `007` houdt de nullen.
- *Land en taal:* twee letters, bijvoorbeeld `DE` en `de`.
- *Grootte:* maximaal 8 MiB en 10.000 rijen per werkblad.

## Later een lijst toevoegen

Klanten, leveranciers en diensten kunt u ook op elk moment uit een CSV- of Excel-bestand halen. Zie [een lijst importeren](customers-suppliers.md#een-lijst-importeren). Voor bankafschriften is er [een apart hoofdstuk](bank.md). Oude facturen en boekingen uit een ander programma kunt u niet importeren, alleen wat nog openstaat.
