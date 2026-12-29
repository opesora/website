# E-facturen lezen en schrijven

Een e-factuur (E-Rechnung) bevat de gegevens van een factuur in een vorm die een programma kan lezen. In Duitsland zijn er twee gangbare soorten. *XRechnung* is een gegevensbestand in XML. *ZUGFeRD* is een pdf die u gewoon kunt lezen, met dezelfde gegevens erin. Een gewone pdf is geen e-factuur.

De app kan een e-factuur van een leverancier controleren. De app kan er ook een maken voor uw eigen factuur. Vraag uw adviseur wanneer u e-facturen moet versturen of accepteren.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie. De app stuurt ook geen facturen naar klanten.

## Een e-factuur van een leverancier controleren

Voeg de leverancier eerst toe aan de [stamgegevens](customers-suppliers.md), met het btw-id. De import maakt nooit zelf een leverancier aan.

1. Open **Inkoop** en ga naar **Inkoopfacturen**.
2. Kies onder **E-factuur importeren** het XML- of pdf-bestand.
3. Vergelijk verkoper, koper, datum, regels en totaal met wat u hebt besteld.
4. Lees **Resultaten van de controle**. Bij een **Fout** kunt u de inkoopfactuur niet boeken. Bij een **Waarschuwing** wel. **Geen bevindingen** betekent dat de app niets heeft gevonden.
5. Controleer de leverancier en kies een **Kostencategorie**.
6. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

![Een ontvangen e-factuur met verkoper, koper, één regel, de btw-specificatie en geen bevindingen](images/e-invoice-import.png)

In **Btw-specificatie** toont de laatste kolom de btw. `S` betekent een verkoop met het normale of verlaagde tarief. `C62` is de code voor *stuk*.

De app bewaart het bestand precies zoals u het hebt ontvangen. U vindt het bij de [inkoopfactuur](bills.md). Bewaar het origineel ook buiten de app, zodat u nooit van één exemplaar afhankelijk bent.

Is er een fout, voer de factuur dan niet met de hand in om de fout te omzeilen. Vraag de leverancier om een gecorrigeerd bestand.

### Wat de app kan lezen

| Geaccepteerd | Niet geaccepteerd |
| --- | --- |
| XRechnung 3.0 als XML, tot 1 MiB | Een gewone pdf of een scan |
| ZUGFeRD of Factur-X als pdf, tot 16 MiB, met het profiel EN 16931 of EXTENDED | De profielen MINIMUM en BASIC WL |
| Facturen en creditnota’s | Gecorrigeerde facturen van type 384 |
| Eén btw-tarief per factuur: 19%, 7% of 0% | Meer btw-tarieven op één factuur. U kunt die lezen, maar niet boeken. |

De app controleert verplichte gegevens, totalen en btw. Op het scherm staat *kernregels offline gecontroleerd; geen volledige KoSIT-validatie*. KoSIT is de Duitse overheidsorganisatie die het officiële controleprogramma uitgeeft. De app controleert niet of de factuur klopt en ook niet of het btw-id geldig is.

## Uw eigen e-facturen voorbereiden

Het bedrijf moet in Duitsland zijn gevestigd. De app maakt alleen een e-factuur als alle gegevens er zijn op het moment dat u de testfactuur uitreikt.

1. Open **Instellingen → Beschikbaarheid per land** en klik op **Nummerreeksen instellen**.
2. Uw eigen bedrijf heeft al nummerreeksen. Vul bij een oefenbedrijf een **Voorvoegsel** in voor **Facturen** en een ander voor **Creditnota’s en annuleringen**, bijvoorbeeld `RE-2026-` en `GS-2026-`, en klik op **Opslaan**. De facturen daarvan krijgen nog steeds een `TEST-`-nummer.
3. Open **Instellingen → Huisstijl**. Vul het adres en het belastingnummer of btw-id in. Vul bij **Gegevens voor e-facturen** de contactpersoon, telefoon, e-mail en IBAN in. Klik op **Opslaan**.
4. Ga terug naar **Beschikbaarheid per land**. Vul alles aan wat onder **Ontbreekt nog** staat.
5. Geef de klant in de [stamgegevens](customers-suppliers.md) een adres, een land en een contactpersoon met e-mailadres. Kies bij **Factuurvorm** wat de klant wil ontvangen.

Daarna controleert de app elke factuur voordat die wordt uitgereikt. Ontbreekt een verplicht gegeven, zoals een adres, dan noemt de app het en wordt de factuur niet uitgereikt. Ontbreekt alleen een gegeven voor de e-factuur, zoals het telefoonnummer of het IBAN, dan reikt de app de factuur uit zonder e-factuur. In uw eigen bedrijf weigert de app de factuur dan en noemt het ontbrekende gegeven, omdat het bestand later niet kan worden toegevoegd. Er wordt geen nummer gebruikt. Bij een klant die als particulier is gemarkeerd, vraagt de app deze gegevens voor de e-factuur niet.

Een klant bij de overheid kan een **Routing-ID voor e-facturen (Leitweg-ID)** hebben. Vul die in bij de klant.

## De bestanden van een testfactuur opslaan

1. [Reik de testfactuur uit](invoices.md) en laat de app de pdf opslaan.
2. Open **Verkoop → Facturen** en zoek de factuur onder **PDF-geschiedenis**.
3. Klik op **E-factuur opslaan (XRechnung)** of **ZUGFeRD-bestand opslaan (PDF)**.
4. De app biedt aan om een verzending vast te leggen. Klik op **Annuleren** als u alleen het bestand wilde bekijken.

Staat er in de rij **Geen e-factuur. Bij het uitreiken ontbrak:**, dan ontbrak er een gegeven. U kunt het bestand later niet meer toevoegen. Vul de gegevens aan, [annuleer de testfactuur](invoices.md) en reik een nieuwe uit.

## Vastleggen hoe de klant de factuur kreeg

1. Klik naast de factuur op **Verzending vastleggen**.
2. Vul **Verzonden op**, **Verzonden via** en **Bestanden** in. Bij **Ontvanger (optioneel)** kunt u een e-mailadres invullen.
3. Klik op **Verzending opslaan**.

Dit is alleen een notitie. De app verstuurt niets en weet niet of het bestand is aangekomen. Stuur geen testfactuur naar een echte klant.

Bij sommige klanten biedt de app de pdf niet los aan. Er staat dan **Deze klant moet een e-factuur ontvangen. Alleen een PDF wordt daarom niet aangeboden.** Dit volgt regels die geen adviseur heeft gecontroleerd.

## Wat de bestanden bevatten

Voor uw adviseur.

| | XRechnung | ZUGFeRD |
| --- | --- | --- |
| Naam | `TEST-INV-00001.xml` | `TEST-INV-00001.pdf` |
| Indeling | XRechnung 3.0 in de syntaxis UBL | De pdf van de factuur met de bijlage `factur-x.xml`, profiel EN 16931. Bij een klant met een routing-ID is de bijlage `xrechnung.xml`. |

Beide bevatten dezelfde gegevens:

- nummer, datum, vervaldatum en het type: 380 voor een factuur, 381 voor een creditnota of annulering
- alleen in een oefenbedrijf: de vermelding `TEST ONLY. Keine echte Rechnung. Keine Zahlung.` (geen echte factuur, geen betaling)
- de referentie die u bij het uitreiken hebt ingevuld, of de routing-ID
- naam, adres, belastingnummer of btw-id en contactpersoon van de verkoper, en naam, adres en e-mail van de koper
- regels met aantal, eenheid, prijs en btw-tarief
- nettobedrag, btw per tarief, totaal, IBAN en leverdatum

*Weggelaten:* uw logo en uw opmaak.

De makers hebben in december 2026 met het KoSIT-programma 39 verzonnen voorbeeldfacturen gecontroleerd. Dat zegt iets over de vorm van de bestanden. Het zegt niet dat de btw of de tekst van een factuur juist is.

## Het bestand met de factuur vergelijken

Kies uw eigen XML-bestand onder **E-factuur importeren**. De app toont de inhoud. Vergelijk nummer, datums, btw en totaal met de pdf. Boek het niet als inkoopfactuur. De btw wordt per regel afgerond en kan daarom een paar cent afwijken van de btw over het totaal.

## De bestanden aan uw adviseur geven

Zeg erbij dat niemand deze bestanden heeft beoordeeld. Vraag de adviseur om de btw-vermeldingen bij verkopen zonder btw te controleren, en ook het type van creditnota’s en de manier waarop u ontvangen e-facturen moet bewaren.

## Bekende beperkingen

- OSS-verkopen worden geweigerd zodra er nummerreeksen zijn opgeslagen.
- Verkopen buiten de btw-heffing krijgen geen e-factuur.
- Voor goederen die naar een ander EU-land gaan, moet het leveradres een postcode en een plaats hebben. Anders is er geen e-factuur.
- Het pakket voor de accountant bevat niet de XRechnung van uw eigen facturen.
