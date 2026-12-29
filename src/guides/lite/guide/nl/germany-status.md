# Zien wat voor Duitsland is vrijgegeven

Voor Duitsland is niets vrijgegeven voor echt gebruik. De app heeft veel Duitse functies, maar het zijn allemaal concepten voor testgegevens. Dit hoofdstuk laat zien waar de app dat meldt en wat u buiten de app moet blijven doen.

Geen belastingadviseur heeft deze functies gecontroleerd. De app verstuurt niets naar een instantie.

## De vrijgavecontrole lezen

Open **Instellingen → Beschikbaarheid per land**.

![Beschikbaarheid per land met het actieve bedrijf, de ontbrekende bedrijfsgegevens en vier onderdelen die allemaal geblokkeerd zijn](images/germany-status.png)

Het bovenste deel gaat over uw bedrijf:

- **Actief bedrijf** noemt het geopende bedrijf. **Testadministratie · Geen echte facturering** betekent dat elke factuur een `TEST-`-nummer krijgt.
- **Factuurnummers en verplichte gegevens** bereidt [e-facturen voor tests](e-invoices.md) voor. **Ontbreekt nog** noemt de bedrijfsgegevens die een Duitse factuur in de app nodig heeft. Een volledige lijst geeft niets vrij.

Het onderste deel is de vrijgavecontrole. **Alleen een referentievoorstel · Niet toegepast op dit bedrijf** betekent: dit is het eerste geval dat de makers willen laten beoordelen. Het is voor elk bedrijf hetzelfde, wat u ook invult. Het gaat om één smal geval: een GmbH (een Duitse bv) die in de getoonde periode diensten in euro’s verkoopt aan andere bedrijven in Duitsland.

| Onderdeel | Op het scherm | Wat het voor u betekent |
| --- | --- | --- |
| **Facturering** | **Geblokkeerd** | U kunt geen echte factuur uitreiken. |
| **Wettelijke administratie** | **Geblokkeerd** | De boekhouding in de app vervangt niet de boekhouding die de wet vraagt. |
| **Belastingaangifte** | **Geblokkeerd** | De app kan geen aangifte versturen. |
| **Salarisadministratie** | **Geblokkeerd** | De app berekent geen lonen. De app verzamelt alleen [gegevens voor de salarisadministratie](people.md). |

Onder elk onderdeel staat wat nog moet worden gecontroleerd. Geen instelling, land, taal of datum geeft een onderdeel vrij. Als u nummerreeksen opslaat, verschijnt de knop **Echte facturering starten**, maar u kunt er niet op klikken.

## Weten wat de concepten kunnen

Dit kunt u allemaal met testgegevens uitproberen:

| Functie | Wat u krijgt | Hoofdstuk |
| --- | --- | --- |
| Duitse btw-codes en rekeningschema’s | Een testboekhouding met SKR03 of SKR04 | [Btw-codes](tax-codes.md), [Rekeningschema](chart.md) |
| Btw-aangifte (Umsatzsteuer-Voranmeldung) | Cijfers op het scherm | [De cijfers lezen](vat-return.md) |
| Opgaaf van EU-leveringen (Zusammenfassende Meldung) | Een importbestand | [De opgaaf voorbereiden](eu-sales-list.md) |
| Éénloketsysteem (OSS) | Een importbestand | [De aangifte voorbereiden](one-stop-shop.md) |
| DATEV | Een boekingsbestand voor uw adviseur | [Het bestand exporteren](datev.md) |
| E-facturen | XRechnung- en ZUGFeRD-bestanden met een `TEST-`-nummer | [E-facturen lezen en schrijven](e-invoices.md) |
| E-Bilanz | Een XBRL-bestand voor een GmbH of UG | [Het bestand voorbereiden](e-bilanz.md) |
| Winstberekening op kasbasis (EÜR) | Cijfers per regel van het formulier | [De winstberekening voorbereiden](cash-basis.md) |
| Gegevens voor een belastingcontrole | Een export, een procedurebeschrijving en twee controles | [Gegevens bewaren](audit-records.md) |
| Vaste activa, overlopende posten en jaareinde | Testboekingen voor de jaarrekening | [Vaste activa](fixed-assets.md), [Overlopende posten](accruals.md), [Jaareinde](year-end.md) |

Op veel van deze schermen en in veel bestanden staat **Niet-beoordeeld concept. Niet voor indiening of publicatie.**, of er staat `ENTWURF` (concept) in de bestandsnaam. Een bestand kan er compleet uitzien en toch fout zijn.

Geen enkel bestand is getest in DATEV of ELSTER (het aangifteportaal van de Duitse belastingdienst), met ERiC (de controlesoftware van de belastingdienst) of in IDEA (de software van de belastingdienst voor controles).

## Uw huidige programma en adviseur blijven gebruiken

Gebruik die voor alles wat telt:

- facturen aan klanten en het versturen ervan
- uw boekhouding, jaarrekening en de gegevens die u moet bewaren
- btw-aangiften, opgaven van EU-leveringen, OSS-aangiften en alle andere aangiften
- lonen, loonbelasting en sociale verzekeringen
- het origineel van elke inkoopfactuur die u ontvangt

Voer geen echte gegevens in om de uitkomsten te vergelijken. Wilt u vergelijken, neem dan een paar gevallen over met verzonnen namen en bedragen.

## Een concept aan uw adviseur laten zien

Een adviseur kan helpen om fouten te vinden. Zeg dit als u een cijfer of bestand geeft:

1. Het komt uit een pilotprogramma en bevat testgegevens.
2. Niemand heeft de functie beoordeeld die het heeft gemaakt.
3. Het mag niet naar een instantie worden gestuurd en niet in een echte boekhouding worden geïmporteerd.

Vraag de adviseur om een bestand alleen in een testadministratie uit te proberen. Elk hoofdstuk in dit deel vermeldt wat het bestand bevat en wat er gecontroleerd moet worden.
