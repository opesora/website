# Een bankafschrift importeren en betalingen koppelen

Uw bank laat zien wat er echt met uw geld is gebeurd. Uw boekhouding laat zien wat u hebt vastgelegd. In dit hoofdstuk vergelijkt u die twee. Hoort bij elke regel van de bank iets in uw boekhouding, dan ontbreekt er niets.

De app maakt geen verbinding met uw bank. U slaat bij uw bank een bestand op en importeert het hier.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie. Gebruik een verzonnen afschrift, niet uw echte.

## Zo werkt het

1. U legt een ontvangst vast bij een [factuur](invoices.md#geld-van-de-klant-vastleggen) of een betaling bij een [inkoopfactuur](bills.md#een-betaling-vastleggen).
2. U importeert het bankafschrift.
3. U *koppelt* ze: u geeft aan dat deze regel en die boeking dezelfde betaling zijn.

Koppelen boekt de betaling niet nog een keer. Het bevestigt de betaling alleen.

## Het bestand voorbereiden

De app leest CSV- en Excel-bestanden met vier kolommen:

| Kolom | Voorbeeld | Betekenis |
| --- | --- | --- |
| `id` | `B-1` | Een nummer dat in elke rij anders is. |
| `date` | `2026-12-28` | Jaar, maand, dag. |
| `reference` | `Lindenhof BANK-101` | De tekst van de betaling. |
| `amount` | `1000.00` | Geld dat u hebt ontvangen. Bij geld dat u hebt betaald, staat een min: `-119.00`. |

1. Open **Financiën → Importeren**.
2. Klik naast **Sjabloon downloaden** op CSV of XLSX en open het opgeslagen bestand in Excel.
3. Kopieer de rijen uit het bestand van uw bank erin en sla het op.

De kolommen van uw bank hebben misschien andere namen. Dat geeft niet. U kunt ze in de volgende stap kiezen. Maar de datums moeten eruitzien zoals in het voorbeeld, bedragen mogen geen scheidingsteken voor duizendtallen hebben (`1000.00`, niet `1,000.00`) en elke rij heeft een eigen `id` nodig. Geeft uw bank zo’n nummer niet, schrijf er dan zelf een op.

## Het bestand importeren

1. Open **Financiën → Importeren**. In het veld **Importeren** hoort **Bankafschrift** te staan.
2. Kies bij een CSV-bestand of de kolommen door een komma of een puntkomma worden gescheiden.
3. Kies uw bestand.
4. Toont de app **Kolommen koppelen**, kies dan bij elk veld de kolom uit uw bestand die erbij hoort.
5. Klik op **Boeking controleren**. U ziet alle rijen, het aantal nieuwe rijen en de som.
6. Klopt alles, klik dan op **Testboeking bevestigen**.

De app opent nu **Betalingen koppelen**.

U mag een bestand importeren dat deels hetzelfde is als het vorige. Rijen met een bekende `id` worden niet nog een keer toegevoegd. Gebruik dus nooit dezelfde `id` voor twee verschillende betalingen.

## De regels koppelen

Open **Financiën → Betalingen koppelen**. De regels van de bank staan onder **Bankafschrift**. Wat u hebt vastgelegd, staat onder **Bankboekingen**.

1. Vink één regel aan onder **Bankafschrift**.
2. Vink onder **Bankboekingen** de boeking aan die erbij hoort.
3. Kijk naar **Verschil**. Daar hoort nul te staan.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

![Een bankregel en een vastgelegde ontvangst, beide aangevinkt, zonder verschil](images/bank-match.png)

Beide verdwijnen uit de lijst. De regel **Niet gekoppeld** toont hoeveel bankregels en boekingen er nog wachten.

U kunt bij één bankregel meer boekingen aanvinken. Dat is handig als een klant twee facturen met één overschrijving heeft betaald.

### De bedragen zijn niet gelijk

Soms houdt de bank kosten in. De klant heeft € 570,00 betaald, maar u hebt € 568,50 ontvangen.

1. Vink beide aan, zoals hierboven. **Verschil** toont € -1,50.
2. Kies **Bankkosten** in plaats van **Alleen koppelen**.
3. Klik op **Boeking controleren**. U ziet dat de app € 1,50 als kosten gaat boeken.
4. Klik op **Testboeking bevestigen**.

Kies **Kasoverboeking** als de regel gaat over contant geld dat u naar de bank hebt gebracht of hebt opgenomen. Dan vinkt u alleen de bankregel aan. Hebt u dit al vastgelegd met [Geld overboeken](#geld-verplaatsen-tussen-uw-eigen-rekeningen), vink dan die boeking aan en kies **Alleen koppelen**.

Heeft het verschil een andere oorzaak, koppel dan niet. Zoek eerst de fout. Misschien klopt het bedrag van de ontvangst niet. [Boek de ontvangst dan terug](invoices.md#een-ontvangst-terugboeken) en leg die opnieuw vast.

### Bij een bankregel hoort geen boeking

U bent vergeten iets vast te leggen. Laat de regel staan en doe eerst dit:

- Bij geld van een klant opent u de factuur en klikt u op **Ontvangst vastleggen**.
- Bij een inkoopfactuur die u hebt betaald, opent u die factuur en klikt u op **Betaling vastleggen**.
- Bij een betaling zonder factuur in de app gebruikt u **Betaalde uitgave**. Kies **Bank** als rekening.

Kom daarna terug en koppel de regel.

### U hebt de verkeerde regels gekoppeld

1. Zoek de koppeling onder **Transacties** onderaan de pagina.
2. Klik op **Koppeling ongedaan maken**.
3. Klik op **Testboeking bevestigen**.

Beide staan weer open. Zijn er bij het koppelen bankkosten geboekt, dan draait de app die ook terug.

## Nog een bankrekening of een kaart toevoegen

Eén bankrekening en één kas zijn er vanaf het begin. Als eigenaar kunt u er meer toevoegen:

1. Open **Financiën → Geldrekeningen** en klik op **Rekening toevoegen**.
2. Vul een **Naam** en een **Code** in.
3. Kies het **Type**. Neem **Tussenrekening voor kaart of betaaldienst** voor geld dat een kaartbedrijf voor u int en later uitbetaalt.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

U kunt de nieuwe rekening kiezen als u een ontvangst of een betaling vastlegt.

## Geld verplaatsen tussen uw eigen rekeningen

U brengt bijvoorbeeld € 50 uit de kas naar de bank.

1. Open **Financiën → Geldrekeningen** en klik op **Geld overboeken**.
2. Kies **Van** en **Naar** en vul het bedrag en een **Referentie** in.
3. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

Was het fout, klik dan in de lijst eronder op **Overboeking terugboeken**.

Op dezelfde pagina legt u een btw-betaling aan de belastingdienst vast. Heeft uw bedrijf maar één eigenaar, dan legt u daar ook het privégeld vast dat u opneemt of inbrengt.

## Als er iets misgaat

| U ziet | Wat u kunt doen |
| --- | --- |
| *CSV error* met een regelnummer | U hebt waarschijnlijk het verkeerde scheidingsteken gekozen. Kies de puntkomma in plaats van de komma. |
| Een melding die eindigt op *input contains invalid characters* | Een datum heeft een andere vorm, bijvoorbeeld `28.12.2026`. Schrijf die als `2026-12-28`. |
| *Kies voor elk veld een andere kolom.* | U hebt dezelfde kolom twee keer gekozen, of een veld is leeg. |
| *Alle afschriftregels zijn al geïmporteerd.* | U hebt dit bestand al eerder geïmporteerd. Er is niets veranderd. |
| *Controleer de afschriftregels en betalingen. Koppel gelijke totalen of selecteer de juiste kosten of overboeking.* | De bedragen zijn verschillend. Kijk naar **Verschil**. |

## Volgende stap

[Tel uw contante geld](cash-count.md) en [sluit daarna de maand af](month-end.md).
