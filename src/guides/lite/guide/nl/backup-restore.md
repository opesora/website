# Back-up maken en herstellen

Er zijn twee soorten kopieën. U hebt ze allebei nodig.

| | Back-upbestand | Automatisch herstelpunt |
| --- | --- | --- |
| Wie maakt het | U | De app |
| Waar staat het | Waar u het opslaat, bijvoorbeeld op een USB-stick | Op deze computer |
| Helpt na een fout | Ja | Ja |
| Helpt als de computer kwijt of kapot is | Ja | Nee |
| Beveiligd met | Uw wachtwoordzin | Uw gebruikersaccount |

## Een back-upbestand opslaan

Een back-upbestand bevat één bedrijf. Herhaal de stappen voor elk bedrijf.

1. Klik linksboven op de naam van uw bedrijf. Wilt u een back-up van een ander bedrijf maken, klik daarnaast dan eerst op **Openen** en kom hier terug.
2. Klik op **Back-up van bedrijf maken**.
3. Vul een **Wachtwoordzin voor herstel** van minstens 12 tekens in en vul die nog een keer in bij **Wachtwoordzin herhalen**.
4. Klik op **Locatie voor de back-up kiezen** en kies een USB-stick of een andere plaats die niet op deze computer is.
5. Wijzig de bestandsnaam zo dat u het bedrijf en de datum erin ziet, bijvoorbeeld `studio-atlas-2026-12-28`. De app stelt altijd dezelfde naam voor en overschrijft geen ouder bestand.
6. Sla het bestand op.

![Het formulier met twee velden voor de wachtwoordzin en de knop ‘Locatie voor de back-up kiezen’](images/backup-save.png)

De app bevestigt dat de back-up is opgeslagen. De datum staat nu bij **Laatste export**.

Naast de back-up verschijnt een klein tweede bestand. De naam eindigt op `.journal-head.json`. Er staat een controlegetal in en er staan geen bedrijfsgegevens in. Bewaar beide bestanden bij elkaar. Voor het herstellen hebt u alleen het `.opesora`-bestand nodig.

*Zonder de wachtwoordzin kan niemand het bestand openen, en wij kunnen u niet helpen als u die kwijtraakt.* Schrijf de wachtwoordzin op en bewaar die op een andere plaats dan de back-up.

Maak een back-up aan het einde van elke werkdag waarop u iets hebt gewijzigd, en altijd voordat u een nieuwe versie installeert.

## Uw herstelpunten controleren

De app maakt vanzelf herstelpunten: bij het starten, elke 15 minuten zolang de app openstaat en bij het sluiten. De app bewaart maximaal zeven kopieën van elk bedrijf en slaat een kopie over als er niets is veranderd.

1. Klik linksboven op de naam van uw bedrijf.
2. Klik op **Automatische herstelpunten**.
3. De nieuwste kopie staat bovenaan. Daar hoort **Gecontroleerd** te staan. Dat betekent dat de app de kopie nog eens heeft geopend en gecontroleerd.

![Twee herstelpunten, beide gecontroleerd, elk met de knop ‘Kopie bekijken’](images/restore-points.png)

Klik op **Nu back-up van wijzigingen maken** om meteen een kopie te maken, bijvoorbeeld voordat u iets nieuws probeert.

## Teruggaan naar een herstelpunt

Dit is handig als u in het geopende bedrijf een fout hebt gemaakt.

1. Open **Automatische herstelpunten** zoals hierboven beschreven.
2. Klik op **Kopie bekijken** naast het moment waarnaar u wilt teruggaan.
3. Vergelijk de twee kolommen. **Huidig** is uw bedrijf nu. **Na herstel** is wat u daarna hebt.
4. Klik op **Herstellen bevestigen**, of op **Annuleren** om niets te veranderen.

![De vergelijking: nu één verkoopdocument, na het herstel geen](images/restore-review.png)

Op dit plaatje zou één offerte verdwijnen, omdat die na de kopie is geschreven. Alles wat u na de kopie hebt gedaan, bent u na het herstel kwijt.

## Een herstel ongedaan maken

De app bewaart de versie van vóór het herstel.

1. Klik linksboven op de naam van uw bedrijf.
2. Klik op **Vorige kopie bekijken**.
3. Controleer de kolommen en klik op **Herstellen bevestigen**.

## Herstellen uit een back-upbestand

Dit is handig op een nieuwe computer, of als de herstelpunten weg zijn.

1. Klik op het startscherm op **Herstellen uit bestand**. Werkt u al in de app, klik dan eerst linksboven op de naam van uw bedrijf.
2. Vul de wachtwoordzin van de back-up in.
3. Klik op **Back-up kiezen om te controleren** en kies het `.opesora`-bestand.
4. Controleer de naam en de aantallen. Er is nog niets veranderd.
5. Klik op **Herstellen bevestigen**.

Staat het bedrijf nog niet op deze computer, dan voegt de app het toe. Staat het er al, dan vervangt de back-up het, en dat kunt u [ongedaan maken](#een-herstel-ongedaan-maken).
## Uw gegevens meenemen

U kunt een bedrijf ook opslaan als gewone bestanden die andere programma’s kunnen lezen, bijvoorbeeld voor uw adviseur of voor een nieuwe start.

1. Klik linksboven op de naam van uw bedrijf.
2. Klik op **Alles als bestanden opslaan** en kies een plek.

U krijgt één ZIP-bestand met:

- tabellen met klanten, leveranciers, diensten, documenten, inkoopfacturen, boekingen, saldi en openstaande bedragen (CSV),
- uw originele pdf’s, e-facturen, inkoopfacturen en bonnen,
- het Excel-bestand `start-again.xlsx`. De installatiehulp van een nieuw bedrijf [kan het lezen](import-formats.md). Het brengt klanten, leveranciers, diensten, openstaande bedragen, bank en kas mee. Alle andere saldi worden één bedrag.

*De bestanden zijn niet versleuteld en dit is geen back-up.* Alleen een back-upbestand brengt dezelfde boekhouding met geschiedenis en nummers terug.


## Uw back-up testen

Een back-up die niemand heeft geprobeerd, geeft geen zekerheid. Doe af en toe stap 1 tot en met 4 van [Herstellen uit een back-upbestand](#herstellen-uit-een-back-upbestand) en klik daarna op **Annuleren**. Dan weet u dat het bestand en de wachtwoordzin werken.

## Als iets niet werkt

| Melding | Wat u kunt doen |
| --- | --- |
| **Onjuiste wachtwoordzin of beschadigde back-up. Controleer de wachtwoordzin of kies een gecontroleerde kopie.** | Typ de wachtwoordzin opnieuw. Let op hoofdletters en de taal van het toetsenbord. Lukt het nog steeds niet, gebruik dan een oudere back-up. |
| **De wachtwoordzinnen moeten gelijk zijn.** | De twee velden zijn verschillend. Vul beide opnieuw in. |
| **Automatische back-up mislukt** | Controleer of de schijf vol is. Klik daarna op **Back-up opnieuw proberen**. |
| **Beschadigd of sleutel niet beschikbaar** | Deze kopie is niet bruikbaar. Kies een andere kopie of een back-upbestand. |
