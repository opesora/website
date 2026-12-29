# De opgaaf van EU-leveringen voorbereiden

De opgaaf van EU-leveringen (Zusammenfassende Meldung, ZM) vermeldt verkopen aan bedrijven in andere EU-landen waarbij de klant de btw verschuldigd is. Elke klant staat er met het btw-id in. Verkoopt u alleen in Duitsland of alleen aan consumenten, dan hebt u waarschijnlijk niets op te geven. Vraag uw adviseur of u opgaaf moet doen en over welke periode.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie.

## Voordat u begint

- Geef elk van deze klanten een **Land** en een **Btw-id** in de [stamgegevens](customers-suppliers.md).
- Gebruik op de factuur een [btw-code](tax-codes.md) voor zaken binnen de EU. De Duitse startcodes zijn `EU` en `EU7` voor goederen, `EUDL` voor diensten en `DREIECK` voor driehoekstransacties. Een factuur met een andere code staat niet in de opgaaf.

## De opgaaf opslaan

1. Open **Financiën → Rapporten → Aangiften en DATEV**.
2. Klik op **Opgaaf van EU-leveringen**.
3. Kies **Maand** of **Kwartaal** en de juiste datums. Gebruik het hele jaar dezelfde soort periode.
4. Corrigeer alles onder **Klanten zonder bruikbaar btw-id**. Is de reden **Ontbrekend**, vul het nummer dan in bij de stamgegevens en kom terug. Stond er een verkeerd nummer op de factuur, dan helpen de stamgegevens niet. [Corrigeer het in de opgaaf](#een-document-in-de-opgaaf-corrigeren).
5. Klik op **Importbestand opslaan**.

![De opgaaf met één Oostenrijkse klant, de knop Importbestand opslaan en het formulier Deze export vastleggen](images/eu-sales-list.png)

De knop ontbreekt of is grijs zolang een btw-id ontbreekt of de verkeerde vorm heeft. De app controleert alleen de vorm. De app vraagt niet bij een instantie na of het nummer geldig is.

## Wat het bestand bevat

Voor uw adviseur. Het bestand is bedoeld voor de import in het formulier van het Bundeszentralamt für Steuern (BZSt, de centrale Duitse belastinginstantie) in ELSTER. Deze import is niet getest.

- *Naam:* `ZM_ENTWURF_2026-10-01_2026-12-31_1.csv`, met de eerste en de laatste dag van de periode. `ENTWURF` betekent concept. Het laatste cijfer telt de bestanden.
- *Indeling:* tekst in UTF-8, kolommen gescheiden door komma’s. De eerste regel is `#v3.0`, de tweede regel bevat de koppen.

| Kolom | Inhoud |
| --- | --- |
| `Umsatzsteuer-Identifikationsnummer (USt-IdNr.)` | Btw-id van de klant zonder spaties |
| `Summe (Euro)` | Totaal van de periode in hele euro’s. Centen vervallen. |
| `Art der Leistung` | `L` goederen, `S` diensten, `D` driehoekstransactie |

- *Wel opgenomen:* één rij per btw-id en soort. Creditnota’s verlagen de rij in de periode van de creditnota.
- *Weggelaten:* rijen van 0 euro, namen, documentnummers, en uw eigen naam en btw-id. De periode staat niet in het bestand, alleen in de naam.
- *Omvang:* 1.500 rijen. Een langere opgaaf geeft meer bestanden.

Met de knoppen CSV en XLSX slaat u een ander bestand op voor uw eigen controle: elke rij met de documenten erachter, en de klanten die niet in de opgaaf kunnen. Dit is niet het bestand voor de instantie. Klik op het scherm op een btw-id om de documenten te zien.

## Vastleggen wat u hebt overhandigd

De app kan latere wijzigingen vinden, maar alleen als de app weet wat u hebt overhandigd.

1. Ga naar **Deze export vastleggen** onder de opgaaf.
2. Vul de dag in bij **Geëxporteerd op**.
3. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

Dit slaat een notitie op in de app. Er wordt niets verstuurd. De app weet niet wat er echt is opgegeven.

## Een document in de opgaaf corrigeren

Gebruik dit als op een factuur het verkeerde btw-id staat, of als een document bij een eerdere periode hoort.

1. Klik in de opgaaf op het btw-id, of op de klant onder **Klanten zonder bruikbaar btw-id**.
2. Klik naast het document op **Corrigeren in de lijst**.
3. Vul het juiste **Btw-id** in, of **Een dag in de periode waar het bij hoort**.
4. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

De afgedrukte factuur blijft zoals die is. Staat er een verkeerd btw-id op, vraag uw adviseur dan of de factuur moet worden vervangen.

## Een correctiebestand opslaan

Verandert er iets nadat u de export hebt vastgelegd, dan toont de tabel **Wijzigingen sinds de laatste export** het oude en het nieuwe bedrag.

1. Klik op **Correctiebestand opslaan**.
2. Leg de export opnieuw vast nadat u het bestand hebt overhandigd.

De naam van dit bestand begint met `ZM_BERICHTIGUNG_ENTWURF`. Het heeft dezelfde kolommen, maar alleen de gewijzigde rijen, met het volledige nieuwe bedrag. Een rij die is vervallen, heeft het bedrag 0. In het bestand staat niet dat het een correctie is. De app herinnert u eraan om dit in het ELSTER-formulier aan te geven.

## De opgaaf met de boekhouding vergelijken

Open **Cijfers voor de btw-aangifte** voor dezelfde periode:

| In de opgaaf | In de cijfers voor de btw-aangifte |
| --- | --- |
| Goederen (`L`) | code 41 |
| Diensten (`S`) | code 21 |
| Driehoekstransacties (`D`) | code 42 |

Vergelijk de precieze bedragen, niet de hele euro’s. De opgaaf laat de centen per klant weg, de aangifte maar één keer. Een verschil van een paar euro is dus normaal.

## Het bestand aan uw adviseur geven

Zeg erbij dat het bestand een niet-beoordeeld concept is. Vraag de adviseur om de btw-id’s en de periode te controleren, en na te gaan welke creditnota’s bij een eerdere periode horen.

## Bekende beperkingen

- De opgaaf volgt de documentdatum.
- U kunt niet zowel een maand als een kwartaal met dezelfde dagen vastleggen.
- Alleen de eigenaar kan een document in de opgaaf corrigeren of een export vastleggen.
- Staat de kleineondernemersregeling aan, dan controleert de app niet of u opgaaf moet doen.
