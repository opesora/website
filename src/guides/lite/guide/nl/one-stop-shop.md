# De OSS-aangifte voorbereiden

Verkoopt u digitale diensten of verzendt u goederen aan consumenten in andere EU-landen, dan kan de btw bij het land van de klant horen. Met het éénloketsysteem (One-Stop-Shop, OSS) geeft u de btw voor al deze landen op in één kwartaalaangifte. Hebt u zulke klanten niet, dan hebt u dit hoofdstuk niet nodig. Vraag uw adviseur of uw verkopen hier thuishoren en of u bent geregistreerd.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Voordat u begint

U hebt voor elk land en elk tarief één [btw-code](tax-codes.md) nodig. Klik onder **Instellingen → Btw-codes** op **Btw-code toevoegen** en kies:

1. **Behandeling**: **Éénloketsysteem: belast in een ander EU-land**.
2. **Tarief (%)**: het tarief van het land van de klant. De app kent geen buitenlandse tarieven. Controleer het tarief met uw adviseur.
3. **Land van de klant**.
4. **Soort levering**: **Diensten** of **Uit Duitsland verzonden goederen**.
5. **Soort tarief**: **Algemeen tarief** of **Verlaagd tarief**.

Gebruik deze code op de testfactuur. Geef de klant een land in de [stamgegevens](customers-suppliers.md).

Probeer dit in een bedrijf zonder nummerreeksen. Zodra u [nummerreeksen](e-invoices.md#uw-eigen-e-facturen-voorbereiden) hebt opgeslagen, weigert de app facturen met een buitenlands tarief.

## De drempel van € 10.000 bekijken

1. Open **Financiën → Rapporten → Aangiften en DATEV**.
2. Klik op **Éénloketsysteem (OSS)**.
3. Klik op **Vorige** of **Volgende** totdat het kwartaal klopt.
4. Lees de tabel onder **Drempel van € 10.000**. Die toont de meegetelde verkopen van dit jaar en van het jaar ervoor.

De app telt verkopen met een OSS-code, en verkopen met Duitse btw aan klanten in andere EU-landen die geen btw-id hebben. Een klant zonder land telt niet mee. De app vergelijkt alleen het totaal met het drempelbedrag. Uw adviseur bepaalt welke verkopen meetellen en welk land de btw krijgt.

Opmerkingen onder de tabel wijzen op documenten die u moet controleren:

- Verkopen met Duitse btw aan klanten in andere EU-landen.
- OSS-verkopen aan klanten met een btw-id. Verkopen aan bedrijven horen hier niet thuis.
- Documenten in vreemde valuta. De app gebruikt de koers van het document. Op het scherm staat dat de aangifte de koers van de Europese Centrale Bank op de laatste dag van het kwartaal vereist.

## Het bestand opslaan

1. Controleer de tabel **Verkopen in het kwartaal**. Klik op een land om de documenten te zien.
2. Controleer **Te betalen over het kwartaal**.
3. Klik op **Importbestand opslaan**.

Met de knoppen CSV en XLSX slaat u voor uw eigen controle een tabel op met dezelfde cijfers, elk document, de drempel en de correcties.

Heeft het kwartaal geen verkopen en geen correcties, dan is er geen bestand. Op het scherm staat dan dat een geregistreerd bedrijf toch een nihilaangifte in het portaal moet indienen.

## Wat het bestand bevat

Voor uw adviseur. Het bestand is bedoeld voor de import in het formulier van het Bundeszentralamt für Steuern (BZSt, de centrale Duitse belastinginstantie). Deze import is niet getest.

- *Naam:* `OSS_ENTWURF_2026-10-01_2026-12-31.csv`, met de eerste en de laatste dag van het kwartaal. `ENTWURF` betekent concept.
- *Indeling:* tekst met komma’s tussen de kolommen en een punt in bedragen. De eerste regel is `#v2.0`. Er zijn geen koppen.

Het eerste cijfer in een rij zegt wat voor rij het is:

| Rij | Kolommen na het cijfer | Voorbeeld |
| --- | --- | --- |
| 1 | Land met verkopen of correcties | `1,FR` |
| 2 | Diensten: land, soort tarief, tarief, bedrag zonder btw, btw | `2,FR,STANDARD,20.00,1000.00,200.00` |
| 3 | Uit Duitsland verzonden goederen: dezelfde kolommen | `3,EL,STANDARD,24.00,250.00,60.00` |
| 6 | Correctie: land, jaar, kwartaal, btw eerst, juiste btw | `6,FR,2026,4,200.00,180.00` |

- *Wel opgenomen:* alle verkopen van het kwartaal met een OSS-code. De factuurdatum telt, ook als de Duitse btw op verkopen pas bij betaling verschuldigd is.
- *Correcties:* een creditnota bij een factuur uit een eerder kwartaal wordt een rij 6. Het bestand van het eerdere kwartaal verandert niet.
- *Weggelaten:* uw naam en btw-id, namen van klanten, documentnummers, goederen die vanuit een ander land zijn verzonden, en verkopen van een vestiging in het buitenland. Correcties op kwartalen van meer dan drie jaar geleden zijn op het scherm gemarkeerd, maar staan niet in het bestand.

## De aangifte met de boekhouding vergelijken

1. Kijk in de [cijfers voor de btw-aangifte](vat-return.md) van hetzelfde kwartaal naar code 45. Daar staan de bedragen zonder btw, samen met andere verkopen die niet in Duitsland worden belast. De buitenlandse btw staat niet in de Duitse aangifte.
2. Vergelijk in **Financiën → Rapporten → Btw-rapport** voor hetzelfde kwartaal **Btw voor andere EU-landen**. Een creditnota voor een eerder kwartaal telt daar in het kwartaal van de creditnota.

## Het bestand aan uw adviseur geven

Zeg erbij dat het bestand een niet-beoordeeld concept is. Vraag de adviseur om te controleren:

- elk buitenlands tarief, en of dat het algemene of een verlaagd tarief is
- of de klanten consumenten zijn, en in welk land ze wonen
- de drempel, vooral als u ook buiten deze app verkoopt
- documenten in vreemde valuta

## Bekende beperkingen

- De app onthoudt niet welke aangifte u hebt ingediend. De btw van een eerder kwartaal komt uit de eigen boekhouding van de app.
- Een verkoop met een verkeerde btw-code staat niet in de tabel. De app kan er maar een deel van vinden.
- De drempel kan niet onderscheiden welke diensten meetellen.
