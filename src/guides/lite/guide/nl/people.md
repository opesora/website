# Personeelsgegevens bijhouden

Hier houdt u bij wat u nodig hebt om de lonen voor te bereiden: wie er voor u werkt, de uren, de verlofdagen en de bonnen van reizen. Aan het einde van de maand slaat u een bestand op voor de persoon of het bedrijf dat uw lonen berekent. Dat is uw salarisadministratie.

*De app berekent geen lonen, belastingen of sociale premies.* De app betaalt niemand en maakt geen loonstroken. Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

Alleen de eigenaar ziet deze pagina’s. Wat u hier invoert, zijn persoonsgegevens van uw werknemers, en [de bestanden op uw computer zijn niet versleuteld](where-data-lives.md#uw-computer-beveiligen). Voer alleen in wat u nodig hebt. Het voorbeeld gebruikt de verzonnen naam `Ada Test`.

Ziet u **Personeel** niet in het menu, [laat de module dan tonen](find-your-way.md#alleen-tonen-wat-u-nodig-hebt).

Klik in elk formulier op **Voorbeeld**, controleer wat u ziet en klik op **Bevestigen**.

## Een werknemer toevoegen

1. Open **Personeel → Werknemers** en klik op **Werknemer toevoegen**.
2. Vul de **Begindatum** in. Dat is de eerste werkdag.
3. Vul het **Personeelsnummer** in. Dat is het nummer dat uw salarisadministratie voor deze persoon gebruikt, bijvoorbeeld `E-1`. U kunt het later niet wijzigen.
4. Vul de **Naam** en het **Werkrooster** in, bijvoorbeeld `Mon-Fri, 40 h`. Het rooster is alleen een notitie.
5. Vul bij **Verlofdagen bij aanvang** in hoeveel verlofdagen de persoon nog heeft.
6. Bevestig.

Gaat iemand weg, klik dan op **Dienstverband beëindigen** en vul de laatste werkdag in. Doe dit voordat u de lonen van die maand voorbereidt. De gegevens van de persoon blijven bewaard.

## Werktijd registreren

1. Open **Personeel → Urenregistratie** en klik op **Uren registreren**.
2. Kies de datum en de werknemer.
3. Schrijf bij **Omschrijving werk** wat de persoon heeft gedaan.
4. Kies de klant, of **Indirecte uren** voor werk binnen uw eigen bedrijf.
5. Vul de **Betaalde uren** in, die u aan de werknemer betaalt, en de **Factureerbare uren**, die de klant aan u betaalt. Bij acht uur waarvan zes voor de klant vult u `8` en `6` in.
6. Bevestig.

Gebruikt u projecten, dan is het makkelijker om [de uren in het project te registreren](projects.md#uw-uren-opschrijven). Het is dezelfde lijst.

Ziet u **Mogelijk dubbele uren**, dan is er al een boeking met dezelfde dag en dezelfde uren. Gaat het echt om ander werk, vink dan **Ik heb gecontroleerd dat dit aparte werkperioden zijn** aan.

Een foute urenboeking wordt niet verwijderd. Klik op **Urenboeking annuleren**, vul de reden in en registreer de uren opnieuw.

Wilt u één urenboeking factureren, klik dan op **Uren factureren** en vul de prijs voor een uur in. Controleer de btw. De app reikt de testfactuur meteen uit, zonder concept. Meer urenboekingen tegelijk factureert u makkelijker [vanuit een project](projects.md#het-werk-factureren).

## Verlof en andere afwezigheid registreren

1. Open **Personeel → Verlof en afwezigheid** en klik op **Afwezigheid registreren**.
2. Kies de datum en de werknemer. Eén registratie is één hele dag. Voor een week hebt u er dus vijf nodig.
3. Kies **Verlofdag**, of **Andere afwezigheid**, bijvoorbeeld bij ziekte. Schrijf nergens de oorzaak van een ziekte op.
4. Bevestig.

Een verlofdag verlaagt de **Resterende verlofdagen**. Klik op **Verlofsaldo aanpassen** om de dagen van een nieuw jaar toe te voegen.

*Afwezigheid en werktijd overlappen elkaar* betekent dat voor deze persoon op deze dag al uren of afwezigheid zijn geregistreerd.

## Reiskosten terugbetalen

Een werknemer heeft iets voor u met eigen geld betaald.

1. Open **Personeel → Reiskosten** en klik op **Bon toevoegen**.
2. Kies de datum en de werknemer.
3. Vul het bedrag en een **Interne referentie** in, bijvoorbeeld `Taxi 14`.
4. Kies bij **Oorspronkelijke bon** het bestand met de bon en bevestig.
5. Betaal de werknemer bij uw bank. Klik daarna naast de bon op **Bankbetaling vastleggen** en bevestig.

Later [koppelt u deze betaling](bank.md#de-regels-koppelen) aan uw bankafschrift.

## De maand voorbereiden voor de lonen

Doe dit als de maand voorbij is en alle uren, afwezigheid en vertrokken werknemers zijn vastgelegd.

1. Open **Personeel → Loonoverdracht** en kies de maand bij **Loonmaand**.
2. Klik op **Loongegevens controleren**.
3. Vergelijk de uren en de afwezigheid van elke persoon.
4. Klik op **Bevestigen**.

![De controle van één maand met de uren en de afwezigheid van één werknemer](images/payroll-review.png)

*Hierna kunt u de uren en afwezigheid van deze maand niet meer wijzigen.* De app laat deze stap op elke dag toe. Controleer dus of de maand echt voorbij is.

5. Sla onder **Goedgekeurde gegevens** het bestand op als CSV of Excel.
6. Geef het bestand zelf aan uw salarisadministratie. Het is niet beveiligd, dus laat het niet in een gedeelde map staan.

## Het loonresultaat invoeren

Uw salarisadministratie geeft u voor de maand drie bedragen: de totale kosten, wat de werknemers krijgen en wat naar anderen gaat, zoals belastingen en verzekeringen.

1. Zet ze in een CSV-bestand met precies deze twee regels, met uw eigen bedragen:

   ```csv
   period,expense,net,other,replaces
   2026-12,500.00,400.00,100.00,
   ```

   Het eerste bedrag moet de som van de andere twee zijn. Laat de komma aan het einde staan.
2. Open **Personeel → Loonoverdracht** en klik op **Loonresultaat importeren**.
3. Kies het bestand, klik op **Voorbeeld** en vergelijk de bedragen.
4. Klik op **Bevestigen**.
5. Hebt u bij uw bank betaald, klik dan op **Bankbetaling vastleggen**, één keer voor **Nettoloon** en één keer voor **Overige schulden**.

Was het resultaat fout, importeer dan een tweede bestand met de juiste bedragen. Schrijf het nummer van de eerste boeking, bijvoorbeeld `TEST-H-9`, achter de laatste komma.
