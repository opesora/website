# De cijfers voor de btw-aangifte lezen

De meeste bedrijven die btw berekenen, geven die in de loop van het jaar op aan de belastingdienst. Het Duitse formulier is een voorlopige btw-aangifte en heet Umsatzsteuer-Voranmeldung (UStVA). De app telt uw testboekingen op per regel van dat formulier. De app vult het formulier niet in en verstuurt het niet. Uw adviseur kan zeggen of u aangifte moet doen, en of dat per maand of per kwartaal is.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## De cijfers tonen

U hebt [btw-codes](tax-codes.md) nodig op uw facturen en inkoopfacturen. Daarmee vindt de app de juiste regel.

1. Open **Financiën → Rapporten → Aangiften en DATEV**.
2. Klik op **Cijfers voor de btw-aangifte**.
3. Kies bij **Periode** de optie **Maand** of **Kwartaal**.
4. Klik op **Vorige** of **Volgende** totdat de datums kloppen.
5. Klik op een tekst onder **Betekenis** om de **Documenten** erachter te zien. Klik op een nummer om het document te openen.

![Cijfers van één kwartaal met regel, code, grondslag en btw, en daaronder het te betalen bedrag](images/vat-return.png)

- **Regel** en **Code** zijn de nummers op het officiële formulier. De code heet in het Duits Kennzahl.
- **Grondslag (€)** is het bedrag zonder btw, in hele euro’s. Zo vraagt het formulier het. Het kleine getal eronder is het precieze bedrag in uw boekhouding.
- **Te betalen**, code 83, is wat u over deze periode zou moeten betalen. Zou u geld terugkrijgen, dan heet de regel **Terug te ontvangen**.
- **Saldo zoals geboekt** verschijnt als het precieze bedrag in uw boekhouding anders is. In het voorbeeld is de btw berekend over 1.000 in plaats van 1.000,50.

## Controleren wat ontbreekt

Verschijnt er een tabel **Niet opgenomen**, dan zijn de cijfers niet volledig. Klik op een reden om de documenten te zien.

| Reden | Wat u kunt doen |
| --- | --- |
| **Verkopen zonder btw en zonder btw-code** | De app weet niet waarom er geen btw is. Vraag uw adviseur welke code past. |
| **Inkopen waarvoor de eigen btw niet is berekend** | De btw-code heeft geen tarief voor de btw die u zelf verschuldigd bent. Zie [Btw-codes instellen](tax-codes.md). |
| **Invoer: de invoer-btw is niet vastgelegd** | Leg de douanebeschikking vast bij de [inkoopfactuur](bills.md). |
| **Betalingen op facturen uit de beginbalans: de btw daarin is onbekend** | Uw adviseur moet deze betalingen splitsen. |

## Wat de cijfers bevatten

Voor uw adviseur. De app gebruikt de regels van de formulieren voor 2026 en 2027. Voor een ander jaar toont de app een waarschuwing.

| Regel | Code | Inhoud |
| --- | --- | --- |
| 13, 14, 15 | 81, 86, 87 | Verkopen tegen 19%, 7% en 0% |
| 16 | 35 / 36 | Verkopen tegen andere tarieven, grondslag en btw |
| 19, 22, 23 | 41, 43, 48 | Goederen verkocht aan EU-bedrijven, uitvoer, vrijgestelde verkopen |
| 25, 26, 28 | 89, 93, 95 / 98 | Goederen gekocht in de EU tegen 19%, 7% en andere tarieven |
| 30 | 46 / 47 | Diensten gekocht van EU-bedrijven |
| 32 | 84 / 85 | Andere inkopen waarbij de koper de btw verschuldigd is (§ 13b UStG) |
| 33, 34, 35 | 42, 60, 21 | Driehoekstransacties, verkopen waarbij de klant de btw verschuldigd is, diensten aan EU-bedrijven |
| 36 | 45 | Andere verkopen die niet in Duitsland worden belast, ook verkopen via het éénloketsysteem |
| 38 tot en met 41 | 66, 61, 62, 67 | Te vorderen btw: inkoopfacturen, goederen uit de EU, invoer-btw, § 13b UStG |

- *Periode:* verkopen en inkoopfacturen tellen op de documentdatum. Is de btw op verkopen [verschuldigd als klanten betalen](tax-codes.md), dan telt die op de dag van de betaling.
- *Creditnota’s* tellen in hun eigen periode, niet in die van de factuur.
- *Afronding:* centen van een grondslag vervallen. De btw voor 19% en 7% wordt berekend over de afgeronde grondslag.
- *Kleine ondernemer (§ 19 UStG):* staat de regeling aan, dan worden vrijgestelde verkopen weggelaten. Alleen de btw die u over inkopen verschuldigd bent, blijft over.
- *Weggelaten:* de codes 39, 44, 49, 50 / 37, 63 tot en met 65, 69, 73, 74, 76, 77, 80, 91, 94 / 96 en 500. Daaronder vallen de bijzondere vooruitbetaling en correcties van te vorderen btw uit eerdere jaren.

*Bestanden:* Met de knoppen CSV en XLSX slaat u de cijfers op met de documenten erachter, één rij per document. De koppen zijn in het Engels. In de kolom `status` staat `draft` (concept). Er is geen bestand voor ELSTER, het aangifteportaal van de Duitse belastingdienst.

## De cijfers met de boekhouding vergelijken

1. Open **Financiën → Rapporten → Btw-rapport** en kies dezelfde periode.
2. Kijk bij **Vergelijking met het grootboek**. Daar hoort te staan: **Het rapport komt overeen met de btw-rekeningen.**
3. Vergelijk **Te betalen** daar met **Saldo zoals geboekt** op de pagina met de cijfers. Staat die regel er niet, vergelijk dan de twee bedragen bij **Te betalen**.

Is er een verschil, kijk dan eerst bij **Niet opgenomen**. Een verschil is een vraag voor uw adviseur. Maak geen correctieboeking om het te laten verdwijnen.

## De cijfers aan uw adviseur geven

Geef de periode, de cijfers en de lijst met documenten die niet zijn opgenomen. Zeg erbij dat de cijfers een niet-beoordeeld concept zijn. Vraag de adviseur om te controleren:

- of elke btw-code bij de juiste code van het formulier hoort, vooral code 87 voor verkopen tegen 0% en de codes 84 en 46 voor btw die u zelf verschuldigd bent
- of inkoopfacturen en creditnota’s in de juiste periode staan
- of het deel van de btw dat u aftrekt juist is

## Bekende beperkingen

- De app controleert niet of een btw-code bij de verkoop past. Een verkeerde code geeft een verkeerde regel.
- De app weet niet wat u al hebt aangegeven. Wijzigt u later een periode, dan maakt de app geen gecorrigeerde aangifte.
- De app herinnert u niet aan een uiterste datum voor de aangifte.
