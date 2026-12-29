# Een offerte schrijven en er een order van maken

In een offerte leest een klant wat u gaat doen en wat het kost. Zegt de klant ja, dan legt u het akkoord vast. De app maakt daarna van dezelfde regels een order en later een factuur. U typt de regels maar één keer.

U hebt minstens één [klant](customers-suppliers.md) nodig. Het is ook handig als uw [diensten](items.md) al in de app staan.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Een offerte schrijven

Studio Atlas biedt Lindenhof Bakery acht uur advies en één workshopdag aan.

1. Open **Verkoop → Offertes** en klik op **Nieuwe offerte**.
2. Kies de **Klant**. De app vult de taal in.
3. Controleer de **Datum** en vul bij **Geldig tot** in hoelang uw aanbod geldt.
4. Kies de dienst bij **Toevoegen uit stamgegevens**. De app voegt een regel toe met de tekst, de eenheid, de prijs en de btw.
5. Vul de hoeveelheid in bij **Aantal**, bijvoorbeeld `8`.
6. Herhaal dit voor de volgende dienst. Klik voor werk dat niet in uw lijst staat op **Regel toevoegen** en typ zelf de tekst en de prijs.
7. Geeft u korting op een regel, vul die dan in bij **Korting**.
8. Controleer de **Voorwaarden**. Die komen uit [uw huisstijl](document-setup.md).
9. Controleer het totaal. Klik daarna op **Opslaan**.

![Een offerte voor Lindenhof Bakery met twee regels en het totaal](images/quote-draft.png)

Het voorbeeld komt uit op € 1.310,00 netto, € 248,90 btw en € 1.558,90 in totaal.

Kijk bij elke regel naar de btw. De app doet een voorstel, maar kan niet weten wat u verkoopt. Lees ook [hoe de app de btw kiest](tax-codes.md#hoe-de-app-de-btw-kiest).

Terwijl u schrijft, bewaart de app vanzelf een concept. Sluit u de app halverwege, dan is het concept er later nog.

Als eigenaar ziet u onder de regels de **Nettomarge**, als u bij uw diensten een kostprijs hebt ingevuld. De klant ziet die nooit.

## De offerte naar uw klant sturen

De app verstuurt geen e-mails. U maakt een pdf en verstuurt die zelf.

1. Open de offerte en klik op **PDF maken**.
2. Wacht tot de pdf onder **PDF-geschiedenis** staat.
3. Klik op **Voorbeeld** om de pdf te bekijken.
4. Klik op **Opslaan en map openen**. Voeg het bestand daarna als bijlage toe aan uw e-mail.

Elke pdf blijft in de geschiedenis precies zoals die was. Zo ziet u altijd wat de klant heeft ontvangen.

## Een offerte wijzigen

Open de offerte, klik op **Bewerken**, wijzig wat nodig is en klik op **Opslaan**. Maak daarna een nieuwe pdf, want in de oude staat nog de oude tekst.

U kunt een offerte zo vaak wijzigen als u wilt, totdat u het akkoord vastlegt.

Is de prijs in uw lijst veranderd, dan staat er bij de regel **Kies een tarief**. Klik op **Handmatig tarief behouden** voor de oude prijs of op **Catalogustarief gebruiken** voor de nieuwe.

## Vastleggen dat de klant akkoord is

1. Open de offerte.
2. Kies bij **Offerteversie** waarmee de klant akkoord is gegaan. Dat is de **Huidige offerte** of een oudere pdf.
3. Vul de datum in.
4. Vul een **Bewijs van akkoord** in. Schrijf op hoe de klant akkoord is gegaan, bijvoorbeeld `E-mail of 28 December`.
5. Klik op **Akkoord vastleggen**.

![Een openstaande offerte met de datum en het bewijs van akkoord](images/quote-accept.png)

Vanaf nu kunt u de offerte niet meer bewerken. Het is het bewijs van wat u hebt afgesproken. Verandert er later iets, klik dan op **Dupliceren** en schrijf een nieuwe.

Is de klant akkoord gegaan met een oudere versie, dan meldt de app: *Deze versie is vervangen en kan niet meer worden geaccepteerd.* Klik op **Kopiëren voor nieuwe bevestiging**. U krijgt een nieuwe offerte met de oude inhoud. Stuur die nog een keer naar de klant en leg daar het akkoord vast.

## Van de offerte een order maken

1. Open de geaccepteerde offerte en klik op **Order aanmaken**. De order heeft dezelfde regels en toont van welke offerte die komt.
2. Is het werk klaar, open dan de order en klik op **Conceptfactuur maken**.

Alle orders staan onder **Verkoop → Orders**. Ga verder met [Een testfactuur schrijven en corrigeren](invoices.md).

## Een offerte opnieuw gebruiken

- Voor een offerte die erop lijkt, opent u de oude en klikt u op **Dupliceren**. De kopie krijgt een nieuw nummer en de datum van vandaag.
- Voor tekst die u vaak nodig hebt, opent u een offerte, vult u een **Sjabloonnaam** in en klikt u op **Opslaan als sjabloon**. De volgende keer kiest u **Sjabloon gebruiken** in de lijst met offertes.

## Als de klant nee zegt

Daar is geen aparte stap voor. Laat de offerte zoals die is. Dit heeft geen gevolgen voor uw boekhouding. Zoekt u later openstaande offertes, kijk dan in de lijst naar offertes zonder het woord *Geaccepteerd*.

## Als er iets misgaat

| U ziet | Wat u kunt doen |
| --- | --- |
| Er is geen klant om te kiezen | Voeg eerst de klant toe. Bestaat de klant al, dan is die misschien gearchiveerd. |
| *Eenheid … wordt niet ondersteund. Kies een van deze codes* | Vul een code voor de eenheid in, zoals `HUR` voor uren. Zie [de gebruikelijke eenheden](items.md#een-dienst-toevoegen). |
| *Vul het inkoopordernummer van de klant in voordat u het akkoord op de offerte vastlegt* | Uw [workflow](document-setup.md#bepalen-welke-stappen-een-document-moet-doorlopen) vraagt om het ordernummer van de klant. Bewerk de offerte en vul het nummer in. |
| **Bewerken** ontbreekt | De offerte is geaccepteerd. Klik op **Dupliceren**. |
