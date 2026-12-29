# Een lijst van vaste activa bijhouden

Voor deze functie is een Duits [rekeningschema](chart.md) nodig. Hebt u dat niet, leg een machine of computer dan vast als gewone inkoopfactuur en vraag uw accountant wat u aan het einde van het jaar moet doen.

Een *vast activum* is iets wat u één keer koopt en jarenlang gebruikt, bijvoorbeeld een bestelbus, een machine of een computer. De app noemt dit ook een *bedrijfsmiddel*. De volledige prijs hoort niet bij de kosten van het eerste jaar. U verdeelt die over de jaren waarin u het middel gebruikt. Het deel voor elk jaar heet *afschrijving*. Wat daarna overblijft, is de *boekwaarde*.

U hebt dit hoofdstuk alleen nodig als u zulke dingen koopt of bezit. Klein gereedschap en papier zijn gewone kosten.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie. Met hoeveel jaar gebruik u mag rekenen en welke methode geldt, zijn fiscale vragen. Vraag het uw adviseur.

## Een bedrijfsmiddel kopen

In dit voorbeeld koopt Studio Atlas op 1 oktober 2026 een bestelbus voor € 7.200 plus btw. Het bedrijf gaat de bus zes jaar gebruiken.

1. Open **Inkoop → Inkoopfacturen** en klik op **Nieuwe inkoopfactuur**.
2. Vul de leverancier, de referentie en de datum in.
3. Kies bij **Kostencategorie** de optie **Vast activum**. Er verschijnen meer velden.
4. Vul de omschrijving `Van` (bestelbus) in en `7200` bij **Netto**, en kies de **Btw-code**. De btw werkt zoals op elke andere inkoopfactuur.
5. Kies bij **Voorgestelde gebruiksduur** de regel `Personenkraftwagen und Kombiwagen · 6 · 4.2.1` (personenauto’s en stationwagens). De 6 is het aantal jaren en het laatste nummer is de regel in de Duitse fiscale tabel. De app vult de rekening en de gebruiksduur in.
6. Controleer **Aangeschaft op** en **In gebruik vanaf**.
7. Voeg de factuur als bijlage toe, klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

De lijst met gebruiksduren is een richtlijn. U kunt een andere waarde invullen bij **Gebruiksduur, jaren**.

## Het afschrijvingsplan bekijken

Open **Financiën → Jaarafsluiting → Vaste activa** en klik op de naam van het bedrijfsmiddel.

![De bestelbus in de lijst: aanschafwaarde 7.200, afgeschreven 300, boekwaarde 6.900 en het plan tot en met 2032](images/asset-register.png)

€ 7.200 over zes jaar is € 1.200 per jaar, of € 100 per maand. In 2026 wordt de bus drie maanden gebruikt. Daarom is het voor het eerste jaar maar € 300. De laatste negen maanden volgen in 2032.

| Jaar | Afschrijving | Boekwaarde aan het einde |
| --- | --- | --- |
| 2026 | € 300 | € 6.900 |
| 2027 | € 1.200 | € 5.700 |
| … | € 1.200 | … |
| 2032 | € 900 | € 0 |

Dit is alleen een plan. In uw boekhouding staat nog niets. *Controleer het plan nu.* Na de eerste afschrijving kunt u alleen de naam, de locatie en de notitie nog wijzigen.

## De afschrijving boeken

Doe dit één keer per jaar, voordat u [het jaar afsluit](year-end.md). Elke maand mag ook.

1. Open **Financiën → Jaarafsluiting → Vaste activa**.
2. Klik op **Afschrijving boeken**.
3. Kies bij **Tot en met het einde van** de maand, hier december 2026.
4. Klik op **Boeking controleren**. De app toont elk bedrijfsmiddel met het bedrag, hier € 300.
5. Klik op **Testboeking bevestigen**.

U kunt een maand niet twee keer boeken. Doet u het nog een keer, dan vindt de app niets om te boeken.

## De regel voor goedkope dingen kiezen

Duitsland heeft speciale regels voor dingen die weinig kosten, bijvoorbeeld een telefoon of een stoel. De eigenaar kiest één regel voor alles wat in hetzelfde jaar is gekocht.

1. Klik op **Regel voor bedrijfsmiddelen van geringe waarde**.
2. Vul het **Kalenderjaar** in.
3. Kies **Tot en met EUR 800 direct** of **Verzamelpost van EUR 250,01 tot en met 1.000**. Bij de eerste hoort de prijs volledig bij de kosten van het eerste jaar. Bij de tweede worden de aankopen van één jaar samengevoegd en over vijf jaar verdeeld.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

De bedragen zijn zonder btw. Kies vervolgens bij **Afschrijving** de passende methode als u de aankoop vastlegt: **Geringe waarde, direct** of **Verzamelpost over vijf jaar**. Zodra een bedrijfsmiddel de regel gebruikt, kunt u die niet meer wijzigen. Vraag het dus eerst uw adviseur.

## Iets toevoegen wat u al hebt

- *U hebt de inkoopfactuur als gewone kosten vastgelegd.* Open de inkoopfactuur en klik op **Als vast activum vastleggen**.
- *U had het al voordat u met de app begon.* Voer eerst de rekening in bij uw [beginsaldi](chart.md#uw-beginsaldi-invoeren). Klik daarna op **Bedrijfsmiddel toevoegen**, kies **De beginbalans** bij **Herkomst van de kosten** en vul de oorspronkelijke prijs en de afschrijving tot nu toe in. De app boekt niets, omdat de waarde er al staat.
- *U brengt iets van uzelf in.* Klik op **Bedrijfsmiddel toevoegen** en kies **Een andere rekening**. Vraag uw accountant welke rekening en welke waarde u moet gebruiken.

## Een bedrijfsmiddel verkopen of afdanken

1. Klik in de lijst op de naam van het bedrijfsmiddel en daarna op **Buiten gebruik stellen**.
2. Vul de **Datum buitengebruikstelling** in.
3. Kies bij **Buitengebruikstelling** de optie **Afgedankt of verloren** of **Verkocht met een factuur**. Schrijf bij een verkoop eerst de testfactuur en kies die dan hier.
4. Vul een **Reden** in.
5. Klik op **Boeking controleren**.

De app boekt de afschrijving tot en met die maand en haalt het bedrijfsmiddel uit de lijst. U ziet **Winst** als u meer hebt gekregen dan de boekwaarde, en **Verlies** als het minder was.

6. Klik op **Testboeking bevestigen**.

## Het hele jaar controleren

Klik op **Verloop van de vaste activa** en vul het **Kalenderjaar** in. De tabel toont wat u op 1 januari had, wat erbij kwam, wat eraf ging, de afschrijving en de waarde op 31 december. In het voorbeeld eindigt de tabel met € 6.900.

Onderaan ziet u aan **Komt overeen met de balans:** dat de lijst en de boekhouding dezelfde waarde hebben. Is er een verschil, dan ontbreekt er vaak een bedrijfsmiddel in een van de twee.

## Een fout corrigeren

| Fout | Wat u kunt doen |
| --- | --- |
| Verkeerde maand of verkeerd bedrag van de afschrijving | Open bij **Geboekte afschrijvingen** de laatste en klik op **Deze afschrijving ongedaan maken**. |
| Verkeerde buitengebruikstelling | Open het bedrijfsmiddel en klik op **Buitengebruikstelling ongedaan maken**. |
| Verkeerde gebruiksduur of methode, en nog geen afschrijving geboekt | Open het bedrijfsmiddel en klik op **Bewerken**. |
| Verkeerde gebruiksduur of methode, en er is al afschrijving geboekt | Met **Bewerken** kunt u dit niet meer wijzigen, ook niet nadat u de afschrijving ongedaan hebt gemaakt. Maak de afschrijving ongedaan, leg een [creditnota bij de inkoopfactuur](bills.md) vast en voer de inkoopfactuur opnieuw in. |
| De inkoopfactuur zelf was fout | Leg een [creditnota bij de inkoopfactuur](bills.md) vast. |

Een geboekte afschrijving in een afgesloten jaar blijft zoals die is.

## Als er iets misgaat

| Melding | Wat u kunt doen |
| --- | --- |
| De pagina vraagt u alleen om een rekeningschema te kiezen | [Kies een rekeningschema](chart.md#skr03-of-skr04-kiezen). |
| **Kies het einde van een maand in dit jaar of een eerder jaar waarvoor nog iets moet worden geboekt. Rond eerst het voorgaande jaar af. Maak latere afschrijvingen ongedaan voordat u een eerdere maand kiest.** | Alles tot en met deze maand is geboekt, of de maand ligt in de toekomst. |
| **Maak eerst de laatste stap ongedaan en geef een reden op. Een bedrijfsmiddel van een inkoopfactuur corrigeert u met een creditnota van de leverancier.** | Ga stap voor stap terug en begin met de nieuwste. |
