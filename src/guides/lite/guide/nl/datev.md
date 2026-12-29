# Een DATEV-bestand voor uw adviseur exporteren

Veel Duitse belastingadviseurs werken met programma’s van DATEV. De app kan de boekingen van een periode wegschrijven als boekingsbestand (EXTF-Buchungsstapel). Dat is een tekstbestand dat bedoeld is om in een DATEV-programma te importeren. U hebt er alleen iets aan als uw adviseur erom vraagt.

Geen belastingadviseur heeft deze functie gecontroleerd. De app verstuurt niets naar een instantie. Het bestand is nog nooit in een DATEV-programma geïmporteerd.

## De instellingen één keer invoeren

Alleen de eigenaar kan dit doen. Vraag uw adviseur naar het adviseursnummer (Beraternummer) en het cliëntnummer (Mandantennummer). Gebruik verzonnen nummers als u het alleen uitprobeert.

1. Open **Instellingen → Btw-codes** en ga omlaag naar **DATEV-export**.
2. Klik op **DATEV instellen**.
3. Vul **Adviseursnummer**, **Cliëntnummer** en **Eerste maand van het boekjaar** in.
4. Vraagt de app naar **Aantal cijfers van een grootboekrekening** en **Rekeningschema**, vul dan in wat uw adviseur zegt. De app vraagt dit niet als u al een [rekeningschema](chart.md) hebt gekozen.
5. Klik op **Wijziging controleren** en daarna op **Wijziging opslaan**.

**Rekeningen aanpassen** toont het nummer dat het bestand voor elke rekening, klant en leverancier gebruikt. U kunt een **Eigen nummer** invullen. Met een rekeningschema wijzigt u de grootboekrekeningen in het schema. Het onderdeel **Boekingssleutels** bevat de codes die DATEV vertellen welke btw moet worden berekend (BU-Schlüssel). Wijzig ze alleen als uw adviseur dat zegt.

## Het bestand opslaan

1. Open **Financiën → Rapporten → Aangiften en DATEV**.
2. Klik op **DATEV-boekingsbestand**.
3. Kies **Maand** of **Kwartaal** en de juiste datums.
4. Klik op **DATEV-bestand opslaan**.

De tabel toont het aantal rijen en het totaalbedrag. Is de knop grijs, dan hebben sommige rekeningen geen DATEV-nummer. De app noemt ze. Vul de nummers in onder **Rekeningen aanpassen** of in uw rekeningschema.

U kunt het bestand ook toevoegen aan het pakket voor uw accountant. Kies **Het DATEV-boekingsbestand toevoegen aan de ZIP voor de accountant** als u [een periode afsluit](month-end.md). Het pakket bevat dan ook een tabel met alle rekeningen en sleutels die het bestand gebruikt.

## Wat het bestand bevat

Voor uw adviseur.

- *Naam:* `EXTF_Buchungsstapel_ENTWURF_2026-10-01_2026-12-31.csv`. `ENTWURF` betekent concept. In de kopregel heet het `ENTWURF ungeprueft`, een niet-beoordeeld concept.
- *Indeling:* EXTF, headerversie 700, categorie 21, formaatversie 13. Windows-1252, puntkomma’s, decimale komma’s. De eerste regel bevat adviseursnummer, cliëntnummer, boekjaar, periode en rekeningschema. De tweede regel bevat 125 kolomnamen.
- *Periode:* alle boekingen met een datum in de periode. Loopt de periode over een boekjaar heen, dan is er één bestand per jaar.

Deze kolommen zijn gevuld. De andere blijven leeg.

| Kolom | Inhoud |
| --- | --- |
| Umsatz, Soll/Haben | Bedrag, en `S` (debet) of `H` (credit) |
| WKZ, Kurs, Basis-Umsatz | Valuta. Bij vreemde valuta ook de koers en het bedrag in euro’s. |
| Konto, Gegenkonto | Rekening en tegenrekening, zonder automatische btw |
| BU-Schlüssel | Boekingssleutel |
| Belegdatum | Documentdatum als dag en maand |
| Belegfeld 1 | Uw nummer bij verkopen, de referentie van de leverancier bij inkoopfacturen |
| Buchungstext | Tekst, maximaal 60 tekens |
| EU-Land u. UStID | Btw-id van de klant bij verkopen in de EU |
| Festschreibung | `0`, niet vergrendeld |

Zo worden de boekingen rijen, met nummers van SKR03:

| Boeking | Rij |
| --- | --- |
| Factuur of creditnota | Klant tegenover de omzetrekening, één rij met btw voor elk tarief. DATEV neemt 19% en 7% over van de rekening. |
| Inkoopfactuur | Leverancier tegenover de kostenrekening, met sleutel 9 (19%) of 8 (7%) |
| Inkoop waarbij u de btw verschuldigd bent | Nettobedrag met sleutel 94, 506, 19 of 18 |
| Betaling | Bank of kas tegenover de klant of leverancier |
| OSS-verkoop | Twee rijen: nettobedrag en buitenlandse btw |
| Beginsaldo | Tegenover 9000, openstaande posten tegenover 9008 en 9009 |

Zou DATEV een andere btw berekenen dan de app heeft geboekt, dan zijn er twee rijen: één voor het nettobedrag en één voor de btw. Klanten beginnen bij 10001 en leveranciers bij 70001. Deze nummers worden langer als uw rekeningen meer dan vier cijfers hebben.

*Weggelaten:* boekingen van de jaarafsluiting, de afbeeldingen en pdf’s van uw documenten, de namen en adressen van klanten en leveranciers als stamgegevens, en de datum van de dienst (Leistungsdatum). Een teken dat Windows-1252 niet kent, wordt `?`.

## Het bestand met de boekhouding vergelijken

1. Vergelijk de rijen met **Financiën → Boekhouding → Journaal** voor dezelfde periode. Eén boeking kan meer rijen opleveren.
2. Vergelijk het totaalbedrag niet met uw verkopen. Het telt alle rijen op, ook betalingen en beginsaldi.
3. Vraag uw adviseur na een proefimport naar het saldo van de bank, de klanten, de leveranciers en de btw-rekeningen. Vergelijk die met **Financiën → Rapporten → Saldibalans**.

## Het bestand aan uw adviseur geven

Zeg erbij dat het bestand een niet-beoordeeld concept is en alleen in een testadministratie mag komen. Vraag de adviseur om te controleren:

- de rekeningnummers en boekingssleutels
- de nummers van klanten en leveranciers, want de namen staan niet in het bestand
- de boekingen met twee rijen, en de rijen met de sleutels 94, 506, 19 en 18
- de beginsaldi. Staan die al in DATEV, dan zouden ze dubbel tellen.

## Bekende beperkingen

- De app onthoudt niet welk bestand u hebt overhandigd. Exporteert u een periode twee keer, dan komen dezelfde boekingen opnieuw.
- De nummers van klanten en leveranciers volgen de volgorde waarin ze voor het eerst zijn gebruikt, tenzij u eigen nummers invult.
- Een bedrag in vreemde valuta staat alleen in euro’s als de koers lager is dan 1 of als het bedrag drie decimalen heeft.
- Een bestand bevat maximaal 99.999 rijen. Kies een kortere periode als het er meer zijn.
- De app kan geen bestand uit DATEV lezen.
