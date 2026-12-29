# Inkoopfacturen en uitgaven vastleggen

Een leveranciersfactuur is een factuur die iemand aan u stuurt. In de app heet die inkoopfactuur. Als u de factuur invoert, kent de app uw kosten, wat u nog moet betalen en wanneer. De app betaalt niets. U betaalt bij uw bank en legt de betaling daarna hier vast.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

Er zijn twee formulieren:

- **Nieuwe inkoopfactuur** voor een factuur die u later betaalt.
- **Betaalde uitgave** voor iets wat u al hebt betaald, bijvoorbeeld een treinkaartje.

## Een inkoopfactuur vastleggen

Cloudhaus Hosting rekent voor december € 100 plus 19% btw.

1. Houd de factuur als bestand klaar: PDF, PNG of JPEG, maximaal 16 MiB. De app heeft het origineel nodig. Hebt u alleen papier, scan de factuur dan of maak een foto.
2. Open **Inkoop → Inkoopfacturen** en klik op **Nieuwe inkoopfactuur**.
3. Kies de **Leverancier**. Is die nieuw, [voeg de leverancier dan eerst toe](customers-suppliers.md#een-leverancier-toevoegen).
4. Vul bij **Referentie** het factuurnummer van de leverancier in, bijvoorbeeld `CH-2201`.
5. Vul de **Datum** in die op de factuur staat, en de **Vervaldatum**.
6. Kies de **Kostencategorie**, bijvoorbeeld **Software**.
7. Schrijf bij **Omschrijving** wat u hebt gekocht.
8. Vul bij **Netto** het bedrag zonder btw in, bijvoorbeeld `100`.
9. Kies de **Btw-code** die bij de factuur past. Bij een leverancier in uw eigen land stelt de app het algemene tarief voor. Neem het tarief dat op de factuur staat.
10. Kies het bestand bij **Oorspronkelijk bestand**.
11. Klik op **Boeking controleren**.

![Het formulier voor een nieuwe inkoopfactuur, ingevuld voor Cloudhaus Hosting](images/bill-form.png)

12. Vergelijk het totaal met het totaal op de factuur, hier € 119,00. Klik daarna op **Testboeking bevestigen**. Is het totaal anders, klik dan op **Bewerken** en controleer het nettobedrag en de btw.

De factuur krijgt een eigen nummer, zoals `BILL-00001`, of `TEST-BILL-00001` in een oefenbedrijf. De factuur staat daarna in de lijst. U kunt het origineel altijd openen vanuit de factuur.

Op het formulier past één bedrag met één btw-tarief. Een factuur met twee tarieven past er niet op. Open **Invoer-btw en gemengd gebruik** alleen als u goederen invoert of iets deels privé gebruikt. Vraag uw adviseur om raad over beide.

Heeft de leverancier een e-factuur als XML-bestand gestuurd, gebruik dan **E-factuur importeren** onder de lijst. De app vult het formulier in vanuit het bestand. Zie [E-facturen lezen en schrijven](e-invoices.md).

## Iets vastleggen wat u al hebt betaald

1. Open **Inkoop → Inkoopfacturen** en klik op **Betaalde uitgave**.
2. Vul het formulier in zoals bij een inkoopfactuur. In plaats van een vervaldatum kiest u de **Rekening** waarvan u hebt betaald: bank of kas.
3. Kies het bestand met de bon. Zonder bestand blijft de knop om verder te gaan grijs.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

De app boekt de kosten en de betaling samen. U vindt deze boekingen onder **Inkoop → Betaalde uitgaven**.

Heeft een werknemer iets met eigen geld betaald, dan hoort dat bij de [reiskosten](people.md#reiskosten-terugbetalen).

## Zien wat u moet betalen

Open **Inkoop → Leverancierssaldi**. **Crediteuren** is wat u alle leveranciers samen schuldig bent. **Achterstallig** is het deel dat te laat is. De lijst toont elke openstaande factuur met de vervaldatum.

Wilt u uw cijfers met een leverancier vergelijken, kies dan de leverancier boven de lijst en sla het **Rekeningoverzicht leverancier** op als CSV of XLSX.

## Een betaling vastleggen

Betaal de factuur eerst bij uw bank. Daarna:

1. Open de factuur en klik op **Betaling vastleggen**.
2. Controleer de **Datum** en vul een **Referentie** in, bijvoorbeeld de tekst van de overschrijving.
3. Kies de **Rekening**.
4. Controleer het **Brutobedrag**. Het openstaande bedrag is al ingevuld.
5. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

Betaalt u maar een deel, vul dan dat bedrag in. De rest blijft onder **Crediteuren** staan. Hebt u te veel betaald, dan wordt de rest **Tegoed bij leverancier**. Dat geld is de leverancier u schuldig.

Als het bankafschrift er is, [koppelt u de regel aan deze betaling](bank.md#de-regels-koppelen). Voer de betaling niet nog een keer in.

## Een inkoopfactuur corrigeren

Een inkoopfactuur die u hebt bevestigd, kunt u niet meer wijzigen. U corrigeert die met een andere boeking.

### De factuur is fout of u krijgt geld terug

1. Open de factuur en klik op **Creditnota**.
2. Vul een **Referentie** en de **Reden** in.
3. Vul het **Brutobedrag** in dat vervalt, inclusief btw. Voor de hele factuur uit het voorbeeld vult u `119` in.
4. Klik op **Boeking controleren** en daarna op **Testboeking bevestigen**.

Was de hele factuur fout, voer die dan opnieuw in met de juiste gegevens. U hebt een andere **Referentie** en een nieuw bestand nodig, want de app onthoudt beide. Zet een letter achter het factuurnummer, bijvoorbeeld `CH-2201-B`.

Hebt u al betaald, dan wordt het bedrag **Tegoed bij leverancier**. Klik op **Terugbetaling** als de leverancier het geld terugstuurt. Klik op **Tegoed verrekenen** om het te gebruiken voor een andere factuur van dezelfde leverancier.

### De betaling is fout

1. Open de factuur en klik op **Betaling terugboeken**.
2. Kies de betaling, vul een **Referentie** in en bevestig zoals eerder.
3. Leg de betaling opnieuw vast met de juiste gegevens.

Doe dit voordat u een creditnota vastlegt. De app boekt alleen de nieuwste boeking van een factuur terug.

## Tijd besparen bij facturen die terugkomen

Open een inkoopfactuur die u hebt ingevoerd en zoek **Sjablonen voor inkoopfacturen**. Vul een **Sjabloonnaam** in en klik op **Sjabloon voor inkoopfactuur opslaan**. Het sjabloon bewaart de omschrijving en de categorie, niet het bedrag.

## Als er iets misgaat

| U ziet | Wat u kunt doen |
| --- | --- |
| *This party reference has already been used for that operation.* | U hebt deze factuur waarschijnlijk al ingevoerd. Zoek de factuur in de lijst. |
| *Dit bestand is al opgenomen. Controleer het origineel voordat u verder gaat.* | Hetzelfde bestand hoort al bij een andere factuur. Controleer of u het juiste bestand hebt gekozen. |
| **Boeking controleren** is grijs | Er is een veld leeg of het originele bestand ontbreekt. |
| U kunt de leverancier niet vinden | De leverancier is gearchiveerd of bestaat alleen als klant. |
