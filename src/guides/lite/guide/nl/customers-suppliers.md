# Klanten en leveranciers bijhouden

Voor elke offerte en factuur hebt u een klant nodig, en voor elke inkoopfactuur een leverancier. Voer ze allemaal één keer in. De app vult daarna het adres, de taal en de betalingstermijn voor u in.

De voorbeelden in dit deel komen van Studio Atlas, een bedrijf dat met [voorbeeldgegevens](create-business.md#stap-2-kies-hoe-u-begint) is aangemaakt. Het heeft de klanten Lindenhof Bakery, Northlight Studio en Atlas Cycles en de leveranciers Cloudhaus Hosting en Paper & Co. Gebruik verzonnen namen zoals deze, niet uw echte klanten.

## Een klant toevoegen

1. Open **Stamgegevens → Klanten** en klik op **Nieuw**.
2. Vul een **Code** in, bijvoorbeeld `C-010`. Dit is uw korte naam voor de klant. U kunt de code later niet wijzigen.
3. Vul de **Naam** in, bijvoorbeeld `Muster Beratung`.
4. Kies de **Documenttaal**. Nieuwe offertes en facturen voor deze klant beginnen in deze taal.
5. Open **Adres** en vul de straat, de postcode, de plaats en het land in.
6. Open **Voorwaarden en referenties** en vul de **Betalingstermijn in dagen** in, bijvoorbeeld `14`. De app berekent daarmee de vervaldatum van een factuur.
7. Klik op **Opslaan**.

![Het formulier van een klant met code, naam, documenttaal en adres](images/customer-form.png)

U bent terug in de lijst. De klant staat daar nu, en ook in het veld **Klant** van elk nieuw document.

Alleen de code en de naam zijn verplicht. De rest kunt u later toevoegen. De andere onderdelen zijn:

| Onderdeel | Waar het voor is |
| --- | --- |
| **Contactpersonen** | De mensen met wie u contact hebt, maximaal tien. |
| **Btw en registratie** | Btw-id, belastingnummer en registratienummer. **Gebruikelijke btw-behandeling** vult de btw-code in op nieuwe regels voor deze klant. |
| **Bankgegevens** | De bankrekening van de klant of leverancier. |
| **Voorwaarden en referenties** | De betalingstermijn, uw referentie en wat een e-factuur nodig heeft. Vink **Particuliere klant (consument)** aan voor iemand die niet voor een bedrijf koopt. |

Wat u bij **Details** schrijft, wordt op documenten onder het adres afgedrukt. Gebruik dit veld niet voor eigen notities.

## Een leverancier toevoegen

Open **Stamgegevens → Leveranciers**, klik op **Nieuw** en vul hetzelfde formulier in.

Verkoopt een klant ook iets aan u, voer de naam dan niet twee keer in:

1. Klik in de rij van de klant op **Bewerken**.
2. Klik op **Voeg ook toe als** Leverancier.

De klant en de leverancier delen nu de naam en het adres. Wijzigt u het adres bij de een, dan verandert het ook bij de ander. De bankgegevens, de betalingstermijn en het vinkje voor het archief blijven apart.

## Gegevens wijzigen

1. Open de lijst en klik in de rij van de klant of leverancier op **Bewerken**.
2. Wijzig wat nodig is en klik op **Opslaan**.

De wijziging geldt voor nieuwe documenten. Pdf’s die u al hebt gemaakt, blijven zoals ze zijn.

Onderaan ziet u de documenten en de openstaande bedragen van deze klant of leverancier. Als eigenaar kunt u daar ook de **Versiegeschiedenis** openen en zien wat er is veranderd.

## Een klant of leverancier niet meer gebruiken

U kunt een klant of leverancier niet verwijderen, omdat oude documenten de gegevens nodig hebben. Archiveer in plaats daarvan:

1. Klik in de rij van de klant of leverancier op **Bewerken**.
2. Vink onder **Voorwaarden en referenties** het vakje **Gearchiveerd: niet tonen bij nieuwe documenten** aan.
3. Klik op **Opslaan**.

U kunt de naam niet meer kiezen in nieuwe documenten. Oude documenten veranderen niet. Haal het vinkje weg om de klant of leverancier weer te gebruiken.

## Een lijst importeren

Dit is handig als uw klanten in Excel of in een ander programma staan.

1. Open **Stamgegevens → Klanten** en klik op **Importeren**.
2. Sla het voorbeeldbestand op (CSV of XLSX) en open het in Excel. U ziet de kolommen die de app kent. Alleen de code en de naam moet u invullen.
3. Vul uw rijen in en sla het bestand op.
4. Kies uw bestand in de app. Controleer bij een CSV-bestand of het scheidingsteken klopt met dat van uw programma: een komma of een puntkomma.
5. Hebben uw koppen andere namen, kies dan bij elk veld de kolom die erbij hoort.
6. Klik op **Voorbeeld**. De app toont hoeveel rijen nieuw, gewijzigd, ongewijzigd of ongeldig zijn. Er is nog niets opgeslagen.
7. Kloppen de aantallen, klik dan op **Toepassen**.

*Eén foute rij houdt het hele bestand tegen.* De lijst met fouten noemt de rij, de kolom en de reden. Verbeter het bestand en kies het opnieuw.

Wilt u klanten wijzigen die al in de app staan, vink dan **Bijwerken op basis van ID toestaan** aan en klik nog eens op **Voorbeeld**. De app herkent de klanten aan hun code.

## De lijst als bestand opslaan

Klik boven de lijst op CSV of XLSX. Het bestand bevat de rijen die u ziet, dus stel eerst de zoekopdracht en het filter in. Met **Kolommen** kiest u wat de lijst toont. Met **Filter opslaan** bewaart u een weergave die u vaak nodig hebt.

## Als er iets misgaat

| U ziet | Wat u kunt doen |
| --- | --- |
| *Ongeldige waarde voor veld name.* | De naam is leeg. Vul de naam in. |
| *Controleer het btw-id. Een Duits btw-id bestaat uit DE en negen cijfers.* | Vergelijk het nummer met een brief of de website van de klant. De app controleert alleen de vorm van het nummer, niet of het echt bestaat. |
| *Controleer het IBAN. De controlecijfers kloppen niet.* | Er ontbreekt een teken of er is een teken fout. Vul het IBAN opnieuw in. |
| *Een code komt meer dan eens voor.* | Deze code is al in gebruik. Kies een andere. |
| **Deze pagina verlaten?** | U hebt nog niet opgeslagen. Klik op **Blijven** en sla op, of klik op **Wijzigingen weggooien**. |

## Volgende stap

Voeg toe [wat u verkoopt](items.md) en [schrijf daarna een offerte](quotes.md).
