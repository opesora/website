# De winstberekening op kasbasis (EÜR) voorbereiden

De winstberekening op kasbasis (Einnahmenüberschussrechnung, EÜR) berekent de winst van een jaar uit ontvangen en betaald geld. Veel eenmanszaken en freelancers in Duitsland gebruiken die in plaats van een balans. Een onbetaalde factuur telt nog niet mee. Vraag uw adviseur of u deze methode mag gebruiken.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## De kasbasis kiezen

Doe dit voordat u iets boekt. Alleen de eigenaar kan het doen.

1. Open **Instellingen → Huisstijl**. Vul bij **Rechtsvorm** die van een eenmanszaak of freelancer in, bijvoorbeeld `Freiberuflerin` (vrouwelijke freelancer). Klik op **Opslaan**.
2. Open **Instellingen → Rekeningschema** en ga naar **Winstbepaling**.
3. Klik op **Winstbepaling wijzigen** en controleer het jaar.
4. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

De methode begint op 1 januari. U kunt die niet wijzigen voor een jaar waarin al iets is geboekt. Bij de rapporten staat daarna **Kasbasis (EÜR)** in plaats van de balans en de winst-en-verliesrekening.

## Privégeld en btw-betalingen vastleggen

Betalingen van facturen en inkoopfacturen tellen vanzelf mee. Twee soorten betalingen legt u apart vast:

1. Open **Financiën → Geldrekeningen** en klik op **Privé- of belastingbetaling**.
2. Kies het **Doel**: **Privéopname**, **Privéstorting**, **Aan de belastingdienst betaalde btw** of **Van de belastingdienst teruggekregen btw**.
3. Vul het bedrag, de datum en een referentie in.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

## De winstberekening controleren

1. Open **Financiën → Rapporten → Kasbasis (EÜR)** en kies het **Jaar**.
2. Is er een deel **Nog niet op het formulier**, kies dan voor elk bedrag een regel. Tot die tijd ontbreken deze bedragen in de winst. Reiskosten en posten uit de beginbalans staan altijd eerst hier.
3. Klik op de naam van een regel om de betalingen erachter te zien.
4. Bekijk **Betalingen rond de jaarwisseling**. Het scherm legt de tiendagenregel uit. Vink een betaling alleen aan als uw adviseur het ermee eens is.
5. Meldt de app dat er afschrijving ontbreekt, boek die dan in de [lijst van vaste activa](fixed-assets.md).
6. Klik op **Bedrag handmatig invoeren** voor iets wat niet in de boekhouding staat, zoals een werkruimte thuis. Schrijf erbij waar het bedrag vandaan komt.

![Winstberekening met opbrengsten, ontvangen btw, handmatig ingevoerde afschrijving, betaalde btw, winst en een privéopname](images/cash-basis.png)

In dit voorbeeld heeft een klant € 595,00 betaald van een factuur van € 1.190,00. De winstberekening telt € 500,00 als opbrengst en € 95,00 als btw. De rest telt mee zodra die is betaald. De privéopname verandert de winst niet.

Bij **Categorieën en regels** kunt u de regel voor een hele groep kosten wijzigen.

## De winstberekening opslaan

Klik bovenaan op de knop CSV, XLSX of PDF. Er is geen bestand voor ELSTER, het aangifteportaal van de Duitse belastingdienst. Op het scherm staat dat u of uw belastingadviseur de cijfers zelf in ELSTER invoert.

De bestanden hebben de naam `Opesora`. Geef ze een andere naam met het bedrijf en het jaar. In de pdf staat de vermelding **Niet-beoordeeld concept. Niet voor indiening of publicatie.** In het CSV-bestand staat die niet, dus vertel het uw adviseur.

## Wat de bestanden bevatten

Voor uw adviseur. De regels volgen het officiële formulier (Anlage EÜR) voor 2026. Voor een ander jaar noemt het scherm het formulier dat het gebruikt.

De pdf bevat de regels met een code en een bedrag, zonder de betalingen erachter. De CSV- en XLSX-bestanden hebben één rij voor elke regel, gevolgd door één rij voor elke betaling:

| Kolom | Inhoud |
| --- | --- |
| `form_year` | Jaar van het formulier. Leeg in de rijen met betalingen. |
| `line`, `code` | Regel en code (Kennzahl) van het formulier |
| `name` | Naam van de regel, of de categorie van de betaling |
| `date`, `posting` | Dag en nummer van de betaling |
| `document`, `reference` | Intern nummer en referentie van het document |
| `EUR` | Bedrag |
| `manual_EUR`, `note` | Handmatig ingevoerd bedrag en waar het vandaan komt |

De meest voorkomende regels:

| Regel | Inhoud |
| --- | --- |
| 12, 15, 16 | Opbrengsten van een kleine ondernemer, opbrengsten met btw, opbrengsten zonder btw |
| 17, 18 | Btw ontvangen van klanten, btw teruggekregen van de belastingdienst |
| 19, 39 | Verkoop van vaste activa, de resterende boekwaarde daarvan |
| 29, 31, 40, 42, 51, 52, 61 | Goederen, personeel, huur, gas, water en licht, software, kantoor, overige kosten |
| 32 tot en met 38 | Afschrijving, bedrijfsmiddelen van geringe waarde en verzamelposten |
| 58, 59 | Btw betaald aan leveranciers, btw betaald aan de belastingdienst |
| 107, 108 | Privéopnames en privéstortingen |

- *Wel opgenomen:* betalingen met een datum in het jaar. Een deelbetaling wordt verdeeld over het nettobedrag en de btw.
- *Weggelaten:* onbetaalde facturen en inkoopfacturen, voorraad, boekingen zonder betaling, de eerste regels van het formulier met uw persoonlijke gegevens, en de regels 94 tot en met 106. Het scherm toont weggelaten boekingen onder **Boekingen die niet meetellen**.
- *Niet berekend:* werkruimte thuis, privégebruik van een auto, het aftrekbare deel van geschenken en maaltijden, en bijzondere fiscale voordelen voor investeringen.

## De winstberekening met de boekhouding vergelijken

1. Neem het saldo van bank en kas aan het einde van het jaar en trek het saldo aan het begin ervan af.
2. Neem de winst uit de winstberekening. Tel de afschrijving en de boekwaarde van verkochte bedrijfsmiddelen erbij op. Trek de prijs van de vaste activa die u hebt betaald en de privéopnames ervan af. Tel de privéstortingen erbij op.
3. Beide bedragen horen gelijk te zijn als alle bedragen een regel hebben en er niets handmatig is ingevoerd.

Is er een verschil, kijk dan naar kaartbetalingen die nog niet op uw bank staan, **Nog niet op het formulier**, **Boekingen die niet meetellen**, **Betalingen rond de jaarwisseling** en handmatig ingevoerde bedragen. Overboekingen tussen uw eigen rekeningen maken niet uit.

## De winstberekening aan uw adviseur geven

Geef de pdf en de tabel. Zeg erbij dat het een niet-beoordeeld concept is. Vraag de adviseur om te controleren:

- of u deze methode mag gebruiken
- de regel voor elke categorie, vooral voor reizen, vergoedingen bij te late betaling en verkopen in andere EU-landen
- betalingen rond de jaarwisseling
- de afschrijving, en elk handmatig ingevoerd bedrag
- als u eerder een balans gebruikte, de correcties voor de overstap

## Bekende beperkingen

- Alleen kalenderjaren. Geen personenvennootschappen en geen boerenbedrijven.
- De app controleert niet of u de kasbasis volgens de wet mag gebruiken.
- Facturen en inkoopfacturen uit de beginbalans zijn niet verdeeld in nettobedrag en btw. Corrigeer de btw met de hand.
- Kaartbetalingen tellen op de dag dat de klant betaalt, niet op de dag dat het geld op uw bank staat.
- Koerswinsten en koersverliezen op geldrekeningen in vreemde valuta worden getoond, maar tellen niet mee.
- Er zijn geen extra formulieren voor vaste activa (Anlage AVEÜR) of voor rente.
