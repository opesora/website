# Gegevens bewaren voor een belastingcontrole

Bij een belastingcontrole kan de Duitse belastingdienst (Finanzamt) vragen om de gegevens van uw boekhouding en om een beschrijving van uw werkwijze. De app heeft daarvoor vier hulpmiddelen. Ze helpen u bij de voorbereiding. Ze maken uw boekhouding niet correct, en niemand heeft er een certificaat voor afgegeven. Alleen uw adviseur of de controleur kan dat beoordelen.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

Alle vier de hulpmiddelen vindt u onder **Financiën → Overdracht aan de accountant**, achter de knoppen bovenaan. De eigenaar en boekhouders kunnen ze gebruiken.

| Knop | Wat u krijgt |
| --- | --- |
| **Export voor belastingcontrole** | Een ZIP-bestand met uw boekhouding als tabellen |
| **Procedurebeschrijving** | Een document dat beschrijft hoe u uw gegevens vastlegt en bewaart |
| **Bewaartermijnen** | Een lijst van hoelang elk jaar moet worden bewaard |
| **Integriteitscontrole** | Een controle of opgeslagen gegevens zijn gewijzigd |

## De export voor de controle opslaan

In de Duitse wet heet dit het overhandigen van gegevens (Datenüberlassung). De controleur leest ze met eigen software, vaak IDEA. Deze export is nog nooit in IDEA geladen.

1. Klik op **Export voor belastingcontrole**.
2. Vink de **Boekjaren** aan.
3. Klik op **Export controleren**. De app maakt de export, leest die opnieuw en vergelijkt die met de boekhouding.
4. Lees de 14 controles. Bij elke controle hoort **Klopt** te staan.
5. Klik op **Export voor controle opslaan**.

![De 14 controles van de export met hun resultaat](images/tax-audit-export.png)

Bij drie controles kan **Verschillen** staan terwijl u toch kunt opslaan: openstaande posten, btw-regels en verwijzingen. Zoek de oorzaak voordat u iets overhandigt. Mislukt een andere controle, dan slaat de app de export niet op. [Meld het probleem](problem-reports.md).

Het ZIP-bestand is niet versleuteld. Het bevat namen, bedragen en documenten. Spreek met uw adviseur en de controleur af wat u overhandigt en hoe.

### Wat de export bevat

Voor uw adviseur. De naam is `Datenueberlassung-2026.zip`.

| Bestand | Inhoud |
| --- | --- |
| `index.xml`, `gdpdu-01-09-2004.dtd` | Beschrijving van alle tabellen en kolommen |
| `Konten.csv` | Rekeningen met beginsaldo, mutaties en eindsaldo voor elk jaar |
| `Journal.csv` | Elke regel van elke boeking, met documentdatum, tijdstip van invoer, nummer, rekening, bedrag, btw-code en gebruiker |
| `Geschaeftspartner.csv` | Klanten en leveranciers |
| `OffenePosten.csv` | Onbetaalde posten aan het einde van elk jaar |
| `Belege.csv`, `Belegpositionen.csv` | Facturen, inkoopfacturen en creditnota’s, en hun regels |
| `Steuerzeilen.csv`, `Steuerschluessel.csv` | De btw per document, en de btw-codes |
| `Geldbewegungen.csv`, `Kontoauszuege.csv`, `Kassenzaehlungen.csv` | Geldbewegingen, regels van bankafschriften en kastellingen |
| `Festschreibungen.csv` | Afgesloten perioden |
| `Stammdatenaenderungen.csv` | Wijzigingen van instellingen, klanten en artikelen, met de oude en de nieuwe waarde |
| `Originale.csv` en de bestanden die daarin worden genoemd | Opgeslagen facturen, e-facturen en documenten van leveranciers |
| `manifest.json`, `hinweise.txt` | Controlegetallen van alle bestanden, en opmerkingen voor de lezer in het Duits. `test_book` geeft aan dat de administratie alleen testdocumenten bevat. `index.xml` zegt hetzelfde in het Duits. |

- *Indeling:* CSV in UTF-8 met puntkomma’s, teksten tussen aanhalingstekens, decimale komma’s, datums zoals `28.12.2026`. De eerste regel bevat de koppen, in het Duits. Debet is positief, credit is negatief.
- *Tijd:* het boekjaar is het kalenderjaar. Het tijdstip van invoer is in UTC. Dat is één of twee uur vroeger dan de Duitse tijd.
- *Rekeningnummers:* zonder [rekeningschema](chart.md) tonen de tabellen interne namen zoals `bank` in plaats van nummers.
- *Weggelaten:* concepten, offertes, orders, personeelsgegevens, details van de salarisadministratie en alles wat niet in de app staat.
- Een puntkomma, een aanhalingsteken of een stuurteken in een tekst wordt vervangen. `manifest.json` noemt elke plaats.

*Vergelijk de export met de boekhouding:* de eindsaldi in `Konten.csv` moeten gelijk zijn aan die in **Financiën → Rapporten → Saldibalans** aan het einde van het jaar.

## De procedurebeschrijving schrijven

De procedurebeschrijving (Verfahrensdokumentation) vertelt hoe documenten binnenkomen, wie ze vastlegt en hoe gegevens zijn beveiligd. De app vult in wat bekend is: gebruikers, back-ups, afgesloten perioden, nummerreeksen, btw-codes en versies van de app. De rest schrijft u.

1. Klik op **Procedurebeschrijving**.
2. Beantwoord de vragen onder **Onderdelen die u aanvult**. Schrijf op wat u echt doet.
3. Klik op **Document bijwerken** en lees het resultaat.
4. Klik op **Opslaan als versie**. Op de knop staat ook het nummer.
5. Sla het document naast de versie op als pdf of Word-bestand, in het Duits of Engels.

Een onderdeel zonder antwoord blijft in het document als open gemarkeerd. Een opgeslagen versie kunt u niet wijzigen. Verandert uw werkwijze, sla dan een nieuwe versie op.

*Wat het bestand bevat:* `Verfahrensdokumentation-1.pdf` in het Duits of `Procedure-documentation-1.pdf` in het Engels, met het nummer van de versie. Het document heeft zes delen: algemene beschrijving, gebruikersdocumentatie, technisch systeem, dagelijks gebruik, interne controles en versies. Er is een regel voor uw handtekening.

Lees het document voordat u het weggeeft. Het toont de map met de gegevens op uw computer, en daarin kan uw Windows-gebruikersnaam staan.

*Vergelijk het met uw bedrijf:* de tabellen komen uit de gegevens, maar uw antwoorden kan de app niet controleren. Vraag uw adviseur of de tekst bij uw bedrijf past.

## Zien hoelang u gegevens moet bewaren

1. Klik op **Bewaartermijnen**.
2. Lees de tabel. Voor elk **Jaar** ziet u **Boeken tot en met**, **Bewijsstukken tot en met** en **Brieven tot en met**.

De app telt vanaf het einde van het jaar van de laatste boeking: 10 jaar voor boeken, 8 jaar voor bewijsstukken en facturen, 6 jaar voor zakelijke brieven. Deze getallen staan op het scherm en geen adviseur heeft ze gecontroleerd. De termijn kan langer duren, bijvoorbeeld tijdens een controle. Dat kan de app niet weten. Is de status **Termijn verstreken, vraag uw adviseur**, verwijder dan niets voordat u het hebt gevraagd.

De pagina toont ook **Oudste record**, het oudste gegeven in uw boekhouding, en de **Laatste gecontroleerde back-up**. Een lijst met jaren bewaart uw gegevens niet. [Maak back-ups](backup-restore.md) en bewaar ze op een andere plek.

### Als u een bedrijf verwijdert

Verwijdert u een bedrijf waarvan de gegevens nog moeten worden bewaard, dan toont de app de jaren en vraagt om een reden. De naam van het bedrijf, de reden en het tijdstip blijven op deze computer in de lijst **Verwijderde bedrijven** staan. De boekhouding zelf is weg. Maak eerst een back-up.

## Controleren of er niets is gewijzigd

1. Klik op **Integriteitscontrole**.
2. Klik op **Controle uitvoeren**. De app leest alle boekingen, opgeslagen documenten en afgesloten perioden opnieuw. Er wordt niets gewijzigd.
3. Lees het resultaat: **Geen wijziging gevonden** of **De gegevens komen niet overeen**.
4. Klik op **Rapport in het Duits opslaan** of **Rapport in het Engels opslaan**.
5. Druk het rapport af en onderteken het.

*Wat het bestand bevat:* `Integritaetspruefung-2026-12-28.pdf` in het Duits of `Integrity-check-2026-12-28.pdf` in het Engels, met de dag van de controle. Het noemt elke controle met het resultaat, het aantal boekingen en het *laatste controlegetal*. Dat is een lang getal dat op dat moment voor het hele journaal staat.

*Vergelijk het met een eerder rapport:* bewaar het laatste controlegetal van elk rapport buiten deze computer. Heeft iemand alle gegevens door andere vervangen, dan ziet de controle alleen dat niet. Een controlegetal dat u ergens anders hebt bewaard, kan helpen om het aan te tonen.

Komen de gegevens niet overeen, stop dan met werken in dit bedrijf. Verwijder niets. Lees [Back-up maken en herstellen](backup-restore.md) en [meld het probleem](problem-reports.md).

De controle zegt niet of uw boekingen juist of volledig zijn.

## De bestanden aan uw adviseur geven

Zeg erbij dat alle bestanden niet-beoordeelde concepten zijn uit een pilotversie met testgegevens. Vraag de adviseur om te controleren:

- of de export in IDEA kan worden gelezen en of de tabellen voldoende zijn
- of er offertes, orders of gegevens van de salarisadministratie bij moeten
- of de procedurebeschrijving bij uw bedrijf past
- de bewaartermijnen, en waar back-ups mogen worden bewaard

## Bekende beperkingen

- Een controleur kan niet in de app inloggen om de boekhouding te bekijken.
- De app heeft geen kassa met beveiligingsmodule, geen archief voor e-mails en geen vastlegging van gescand papier.
- Er is geen elektronische handtekening en geen tijdstempel van buitenaf.
- Zonder team heeft elke boeking de gebruiker `owner`. De app kan niet bewijzen wie er achter de computer zat.
- De app kan niet voorkomen dat iemand de map van de app in Windows verwijdert.
