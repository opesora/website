# Het E-Bilanz-bestand voorbereiden

De E-Bilanz is de elektronische balans die een Duitse vennootschap naar de belastingdienst (Finanzamt) stuurt. Het bestand bevat de jaarrekening, ingedeeld in officiële posten (de *taxonomie*). De app maakt een conceptbestand voor een GmbH of een UG, dat zijn Duitse vennootschappen die op een bv lijken. Een eenmanszaak op kasbasis gebruikt in plaats daarvan de [winstberekening op kasbasis](cash-basis.md).

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie. Het bestand is nog nooit gecontroleerd met ERiC, de controlesoftware van de Duitse belastingdienst.

## Voordat u begint

- De vennootschap is een GmbH of een UG, en het boekjaar is het kalenderjaar 2026 of 2027.
- Het bedrijf heeft een [rekeningschema](chart.md).
- De boekhouding bevat het hele boekjaar. De beginsaldi staan op de eerste dag van het jaar, of op de eerste dag van een nieuwe vennootschap.
- De [afschrijving](fixed-assets.md) is geboekt en het [jaar is afgesloten](year-end.md). U kunt ook eerder een bestand opslaan, maar dan staat er *voorlopig* in.

## De bedrijfsgegevens invoeren

Alleen de eigenaar kan dit doen. Gebruik verzonnen gegevens als u het uitprobeert.

1. Open **Financiën → Rapporten → E-Bilanz** en kies het **Boekjaar**.
2. Klik op **Bedrijfsgegevens invullen**.
3. Vul het formulier in. **Belastingnummer, 13 cijfers** is de lange vorm die ELSTER gebruikt, het aangifteportaal van de Duitse belastingdienst, en niet de korte met schuine strepen. Het vijfde cijfer is 0.
4. Is de vennootschap in dit jaar begonnen, vul dan **Begin van het eerste boekjaar, voor een nieuw bedrijf** in.
5. Vraag uw adviseur naar het laatste vakje. Daar staat dat fiscaal geen andere waarden gelden dan in uw boekhouding. Zonder deze bevestiging is er geen bestand.
6. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

## De posten controleren

Elke rekening hoort bij één post. Voor de rekeningen van de eigen rekeningschema’s doet de app een voorstel.

1. Lees **Voordat het bestand kan worden opgeslagen**. Ontbreekt dit deel, dan staat er niets open.
2. Noemt het een rekening die u zelf hebt toegevoegd, ga dan naar **Rekeningen en posten**. Kies de **Post** en klik op **Posten controleren** en daarna op **Wijziging opslaan**.
3. Vink **Alleen posten met een waarde** aan voor een korte lijst.
4. Lees de opmerkingen bovenaan. Ze noemen bedragen die niet zeker zijn, bijvoorbeeld door ontbrekende afschrijving.

![Posten met een waarde: debiteuren, kas, bank, kapitaal en crediteuren, elk met hun rekening](images/e-bilanz.png)

*NIL* betekent dat de boekhouding geen rekening voor deze post heeft. Dat is iets anders dan 0,00.

## Het bestand opslaan

1. Laat **Rekeningsaldi opnemen** aangevinkt. Op het scherm staat dat de saldi verplicht zijn voor boekjaren die na 2024 beginnen.
2. Klik op **XBRL-bestand opslaan**.
3. Sla ook de pdf of de tabel op om te lezen. De knoppen staan ernaast.

U kunt het bestand ook toevoegen aan het pakket voor uw accountant. Kies daarvoor **Het E-Bilanz-bestand toevoegen aan de ZIP voor de accountant bij een jaarafsluiting** nadat u [het jaar hebt afgesloten](year-end.md).

## Wat het bestand bevat

Voor uw adviseur.

- *Naam:* `E-Bilanz_ENTWURF_2026.xbrl`. `ENTWURF` betekent concept. In de tweede regel van het bestand staat `UNGEPRUEFTER ENTWURF`, een niet-beoordeeld concept.
- *Indeling:* XBRL met de kerntaxonomie 6.10, voor beide jaren. Voor 2026 staat op het scherm dat 6.9 de gewone versie is en dat het Duitse ministerie van Financiën ook 6.10 accepteert.

| Deel | Inhoud |
| --- | --- |
| Bedrijf en rapport (GCD) | Naam, rechtsvorm, grootteklasse, belastingnummer, activiteit, adres, boekjaar, status |
| Balans | Alle verplichte posten, met een bedrag of NIL |
| Winst-en-verliesrekening | Naar soort kosten (Gesamtkostenverfahren) |
| Vergelijking van het bedrijfsvermogen (Betriebsvermögensvergleich) | Kapitaal aan het einde en aan het begin, gestort en opgenomen geld |
| Verloopoverzicht van de vaste activa (Anlagenspiegel) | Aanschafwaarde, investeringen, desinvesteringen, afschrijving en boekwaarde uit de [lijst van vaste activa](fixed-assets.md) |
| Rekeningsaldi (Kontennachweis) | Nummer, naam en saldo van elke rekening onder de post |

- *Status:* `endgültig` (definitief) nadat het jaar in de app is afgesloten, daarvoor `vorläufig` (voorlopig). In elk bestand staat `erstmalig`, een eerste rapport.
- *Verslaggevingsstandaard:* `Einheitsbilanz`, één balans voor het handelsrecht en het belastingrecht.
- *Weggelaten:* de aansluiting op de fiscale waarden (Überleitungsrechnung), de winstbestemming, gegevens van de aandeelhouders, bedragen van het jaar ervoor, de toelichting en het bestuursverslag.

De tabel als CSV of XLSX heeft de kolommen `position`, `field`, `account`, `name` en `value_EUR`.

## Het bestand met de boekhouding vergelijken

1. Open **Financiën → Rapporten → Balans** voor 31 december van hetzelfde jaar. De totalen van beide kanten moeten gelijk zijn aan die in de E-Bilanz.
2. Vergelijk de winst of het verlies met **Financiën → Rapporten → Winst-en-verliesrekening**.
3. Hebt u vaste activa, vergelijk het verloopoverzicht dan met [uw lijst van vaste activa](fixed-assets.md).

## Het bestand aan uw adviseur geven

Geef het XBRL-bestand samen met de pdf. Zeg erbij dat het bestand een niet-beoordeeld concept is en niet mag worden verstuurd. Vraag de adviseur om te controleren:

- de post van elke rekening, vooral uw eigen rekeningen en posten met de aanduiding **verzamelpost**
- of één balans voor de belasting echt genoeg is
- of taxonomie 6.10 voor 2026 juist is
- het verloopoverzicht van de vaste activa en elke NIL daarin
- het bestand zelf, met ERiC of eigen software

## Bekende beperkingen

- Geen personenvennootschappen en eenmanszaken, geen ander boekjaar dan het kalenderjaar en geen speciale taxonomieën voor bepaalde branches.
- De app weigert het bestand als u rekeningen gebruikt die het belastingrecht niet toestaat in een fiscale balans, zoals latente belastingen.
- Er is geen gecorrigeerd rapport voor een jaar dat al is verstuurd.
- Het verloopoverzicht blijft onvolledig als de lijst van vaste activa het bedrag in de boekhouding niet verklaart.
