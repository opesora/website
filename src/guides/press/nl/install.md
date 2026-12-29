# Press-naslag voor operators

Begin voor een persoonlijke installatie met [Press installeren en inloggen](../guide/nl/install.md). Gebruik voor dagelijkse taken de [handleiding](../guide/nl/README.md). Deze naslag behandelt verificatie, serverconfiguratie, opslag en herstel.

## Downloaden en controleren

Download het archief voor uw platform en `SHA256SUMS` van dezelfde vertrouwde bron. De lokale releasebuild schrijft ze naar `dist/release/0.11.0/`. Met de controlesom ontdekt u wijzigingen in het archief. Vergelijk deze met een controlesom uit een vertrouwde bron.

| Systeem | Archief |
| --- | --- |
| Windows x64 | `press-0.11.0-windows-amd64.zip` |
| Linux x64 | `press-0.11.0-linux-amd64.tar.gz` |
| Linux ARM64 | `press-0.11.0-linux-arm64.tar.gz` |
| macOS Intel | `press-0.11.0-darwin-amd64.tar.gz` |
| macOS Apple silicon | `press-0.11.0-darwin-arm64.tar.gz` |

Voer op Windows PowerShell uit vanuit de downloadmap en vergelijk de getoonde hash met de Windows-regel in `SHA256SUMS`.

```powershell
Get-FileHash .\press-0.11.0-windows-amd64.zip -Algorithm SHA256
New-Item -ItemType Directory .\press-0.11.0
tar.exe -xf .\press-0.11.0-windows-amd64.zip -C .\press-0.11.0
Set-Location .\press-0.11.0
.\press.exe version
```

Stel op Linux of macOS `archive` in op uw bestand. Gebruik `sha256sum` op Linux of `shasum -a 256` op macOS en vergelijk het resultaat met de bijbehorende regel in `SHA256SUMS`.

```sh
archive=press-0.11.0-linux-amd64.tar.gz
sha256sum "$archive"
mkdir press-0.11.0
tar -xzf "$archive" -C press-0.11.0
cd press-0.11.0
./press version
```

De macOS-archieven zijn niet ondertekend. Als Gatekeeper een gecontroleerde kopie blokkeert, kunt u die specifieke poging bekijken onder **Systeeminstellingen → Privacy en beveiliging** en **Open toch** gebruiken als u het programma vertrouwt. Volg de regels van uw organisatie voor niet-ondertekende software.

## Eerste start

Voer voor een nieuwe site `press serve` uit vanuit de gewenste werkmap. Het standaardadres is `http://127.0.0.1:8080`. Houd de installatie-URL geheim. Zie [voor het eerst inloggen en een nieuwe installatielink maken](../guide/nl/install.md). Gebruik bij het vernieuwen van de link met een expliciet adres dezelfde `--addr` als bij `serve`.

## E-mail en lezers

Geef voor SMTP met authenticatie `PRESS_SMTP_PASSWORD` op via de afgeschermde serveromgeving. Press stuurt dit wachtwoord naar de geconfigureerde host. Laat alleen vertrouwde medewerkers wijzigingen aanbrengen. Voor toegang tot het postvak uit zijn zowel rechten voor gebruikersbeheer als voor instellingenbeheer nodig. Wanneer SMTP is geconfigureerd, maakt Press linktokens onleesbaar in de recente verzendgeschiedenis. Zie [e-mail instellen en testen](../guide/nl/problems.md#e-mail-komt-niet-aan).

Registratie onder **Instellingen → Lezers** is standaard uitgeschakeld. Nieuwe lezers zijn abonnees. E-mailverificatie is standaard ingeschakeld. Als u die uitschakelt, kan iemand zich met het adres van een ander registreren. Zie [privacyverzoeken](../guide/nl/privacy.md) en [accounts voor medewerkers](../guide/nl/people.md).

## Beheer

Alleen eigenaren kunnen de verplichte tweestapsverificatie, de bewaartermijn van het auditlogboek, de URL van de releasefeed en de code in de kop- en voettekst wijzigen. Zie [accounts en beheer](accounts.md) voor rechten van rollen, herstel en het formaat van de releasefeed en [beheer van Press](admin.md) voor bewerken en media.

## Veilige modus

Eigenaren kunnen onder **Weergave → Code in kop- en voettekst** code voor de hele site toevoegen. Als u code toevoegt, zijn inline scripts en stijlen op openbare pagina’s toegestaan. Stel `PRESS_SAFE_MODE=true` of in TOML `safe_mode = true` in en start Press opnieuw om deze codefragmenten over te slaan en het standaard Content Security Policy voor openbare pagina’s te gebruiken. Zie bij een plug-infout [Veelvoorkomende problemen](../guide/nl/problems.md).

## Een plug-in toevoegen

Controleer een pakket met `press plugin test DIRECTORY`. Open **Plugins → Plugin toevoegen** en kies het zipbestand. Controleer de gevraagde rechten en de exacte uitgaande HTTPS-endpoints voordat u ze goedkeurt. Installeer zonder te activeren als u eerst vereiste instellingen moet invullen. Press bewaart het geüploade gastprogramma, de instellingen, goedkeuringen en plug-ingegevens in de sitedatabase. Gecompileerde Wasm-bestanden onder `<data>/plugins/wasm` vormen een cache en kunnen opnieuw worden gegenereerd.

Press pauzeert plug-ins die herhaaldelijk mislukken of hun uitvoeringstijd opgebruiken. Controleer het foutenlogboek en los de oorzaak op voordat u een gepauzeerde plug-in weer activeert.

### Lokale diensten

Plug-ins kunnen privéadressen alleen bereiken als de server dat toestaat. Eén afzonderlijke site staat het standaardadres van Ollama toe, `http://127.0.0.1:11434`. Om andere adressen voor de [schrijfassistent](plugins/assistant.md) te gebruiken, stelt u in de TOML-configuratie `local_services = ["http://127.0.0.1:11435"]` in of `PRESS_LOCAL_SERVICES` op een lijst gescheiden door komma’s. Een lege lijst staat niets toe. Een netwerk van sites staat standaard niets toe.

## Toepassingen en agents verbinden

Geef onder **Profiel → Applicatietokens** het token een naam, selecteer de benodigde scopes en kies een vervaldatum. Kopieer het geheim wanneer Press het toont en bewaar het veilig. Gebruik het als HTTP-bearertoken. Trek een token in via Profiel. Eigenaren kunnen ook tokens van andere gebruikers intrekken.

Om een browserfrontend op een andere origin gepubliceerde inhoud te laten lezen, opent u **Instellingen → Headless** en vult u de exacte origin in, inclusief het schema en een eventuele afwijkende poort. CORS is standaard uitgeschakeld. Het geldt voor ondersteunde openbare leesroutes en staat geen inloggegevens of schrijfbewerkingen toe.

Voer `press help` of `press help <command>` uit voor lokale operatoropdrachten. Voer de server met dezelfde configuratie uit en gebruik `/api/v1/mcp` voor MCP via HTTP, of start `press mcp` voor stdio met een applicatietoken met beperkte scopes in `PRESS_TOKEN`. [CLI-naslag](cli.md) · [MCP instellen en scopes](mcp.md)

## Overstappen van WordPress

Volg de [handleiding voor WordPress-import en verificatie](import.md). Gebruik voor lokale media `press import wordpress FILE --uploads PATH` met een uploadmap of zipbestand.

## Inhoud exporteren

Kies onder **Gereedschap → Exporteren** **WordPress-XML exporteren** voor WXR. Voer voor een overdraagbare momentopname van de inhoud `press export json --json` uit en daarna `press export download JOB FILE`. Beide taken leveren bestanden op die u kunt downloaden. Zet Press-JSON terug op een site zonder inhoud met `press import json FILE`. JSON bevat de itemtalen en vertaalkoppelingen. Gebruik een back-up van de database en bestanden om accounts, vormgeving en de toestand van plug-ins te herstellen.

Gebruik `press export static NEW_DIRECTORY` om de anoniem toegankelijke site en de bijbehorende lokale bestanden naar een nieuwe map te schrijven.

## Een back-up van een site maken

Zie [Back-ups](../guide/nl/backups.md) voor planning, bewaartermijn en herstel op dezelfde site. Press bewaart altijd de nieuwste dagelijkse back-up en veiligheidskopieën.

- **Kopieën buiten de server.** Kies S3-compatibele opslag, zoals Amazon S3, Cloudflare R2, Backblaze B2 of MinIO, en vul het adres, de bucket en de sleutels in. Press controleert deze voordat ze worden opgeslagen. De sleutels hebben rechten nodig om bestanden te lezen, te schrijven, op te sommen en te verwijderen. Een privéadres voor opslag moet in `local_services` staan.
- **Een servermap.** Om naar een gekoppelde schijf te kopiëren, stelt u `backup_dir` in de TOML-configuratie of `PRESS_BACKUP_DIR` in. Elke site krijgt daarin een eigen map. Een ontbrekende map wordt als fout gemeld, zodat een losgekoppelde schijf opvalt.
- **Fouten.** Een mislukte back-up of kopie verschijnt onder **Gereedschap → Sitestatus** en wordt naar de beheerders van de site gemaild.

Back-ups op dezelfde schijf delen ruimte met ongewijzigde mediabestanden. Een dagelijkse back-up kost dus vooral de grootte van de database.

Gebruik voor herstel op een andere server [`press restore`](cli.md#herstellen) met het gedownloade of externe bestand. Bewaar de configuratie en installatiesleutel bij uw herstelmateriaal. Zonder de installatiesleutel moeten opgeslagen sleutels voor plug-ins en opslag opnieuw worden ingevoerd.

PostgreSQL vereist compatibele programma’s `pg_dump` en `pg_restore` in het PATH van de service. De databasegebruiker heeft rechten nodig om het siteschema aan te maken en te vervangen.

## Oude adressen omleiden

Redacteuren en site-eigenaren kunnen [afzonderlijke omleidingen beheren](../guide/nl/sharing.md). Automatische omleidingen gelden ook voor gewijzigde termadressen.

- Vul een pad in zoals `/old-page`, of `/old/*` voor alles onder `/old`. Een nieuw adres dat op `/*` eindigt, behoudt de rest van het oude adres.
- Kies een permanente verhuizing (301), een tijdelijke verhuizing (302) of een pagina die is verdwenen (410).
- Een pagina gaat altijd vóór een omleiding met hetzelfde adres. De meest specifieke omleiding heeft voorrang.
- **CSV importeren** leest de kolommen oud adres, nieuw adres en status. De status mag ontbreken en is dan 301. Komma’s, puntkomma’s en tabs werken. Press voegt de juiste regels toe en vermeldt elk duplicaat, elke lus en elke fout met het regelnummer.
- **Ontbrekende pagina’s** toont de adressen die bezoekers in de afgelopen 30 dagen niet hebben gevonden. Kies **Omleiding aanmaken** naast een adres. Press bewaart het pad en een dagelijks aantal, zonder de query, het IP-adres of de browser. Bezoeken van ingelogde medewerkers worden niet geteld.

Een omleiding kan het deel na een vraagteken niet herkennen. Oude WordPress-adressen zoals `/?p=12` worden door de WordPress-import afgehandeld.

## Feeds en talen

Zie [Talen instellen](../guide/nl/languages.md) voor taalcodes van inhoud en vertaalde menu’s. Gekoppelde openbare items bevatten wederzijdse verwijzingen naar de andere talen.

De site publiceert RSS op `/feed.xml`. Auteurs- en datumarchieven hebben ook een `feed.xml` onder het archiefpad. Zoekresultaten zijn beschikbaar op `/search/feed.xml?s=search+words`. Begin het feedpad voor een andere taal dan de standaardtaal met het voorvoegsel van die taal, zoals `/uk/search/feed.xml?s=сад`.

## Meerdere sites aanbieden

Laat elke sitehostnaam in DNS naar de installatie verwijzen en configureer TLS voor elke hostnaam op de proxy. Schakel het netwerk in met de configuratie en gegevensmap van de bestaande site:

```sh
press network enable --hostname first.example.com
press site create --hostname second.example.com --title "Second site" --email owner@example.com
press setup-link --site second.example.com
press option set --site second.example.com site.title '"Second site"'
```

Houd de sleutel van de netwerkeigenaar geheim. Log in via `/network/` op de primaire hostnaam om sites in de browser te beheren. De bestaande site wordt de primaire site en behoudt de database en bestanden. Het netwerkregister staat in `network/registry.db`. Secundaire SQLite-databases en sitebestanden staan in `network/sites/<site-id>/`. Bij PostgreSQL heeft elke secundaire site een eigen schema, terwijl de bestanden nog steeds in de map van die site staan. Accounts, sessies, media en plug-ins gelden per site.

Geef de oorspronkelijke HTTP-`Host` door via de proxy, of laat de proxy bij elk verzoek `X-Forwarded-Host` met die hostnaam overschrijven. Stel `PRESS_TRUSTED_PROXIES` in op de exacte CIDR van de proxy, zodat Press de proxyheader alleen van die proxy accepteert. Richt CLI-opdrachten per site met `--site` op de gewenste hostnaam. Beheer van het hele netwerk gebruikt `press network` en `press site`.

## Als Linux-service uitvoeren

Zie [De site online zetten](../guide/nl/go-live.md) voor de checklist van de site-eigenaar met domein, e-mail en lancering.

Als u het domein, de poort of het protocol van een zelfstandige site wijzigt, stopt u Press en draagt u de volledige gegevensmap over, inclusief `backups/managed`. Behoud de oorspronkelijke installatiesleutel en database, inclusief een eventuele aparte PostgreSQL-database. Gebruik dezelfde databasedriver. Bescherm de oorspronkelijke bestanden totdat u een eerdere back-up hebt gedownload en op het nieuwe adres een nieuwe hebt gemaakt.

Nieuwe beheerde back-ups dragen een sitekenmerk dat van de installatiesleutel en het oorspronkelijke installatierecord is afgeleid. Om oudere back-ups na een verhuizing te herkennen, leest Press het installatierecord uit de SQLite-snapshot of gebruikt het een compatibele `pg_restore` in PATH om de PostgreSQL-dump offline te onderzoeken. Back-ups die niet overeenkomen, blijven op de schijf maar verschijnen niet in de lijst. Multisite-back-ups vereisen nog steeds het oorspronkelijk geconfigureerde adres.

Installeer het programma als `/usr/local/bin/press` en maak een systeemaccount `press` zonder bijzondere rechten. Sla dit voorbeeld op als `/etc/systemd/system/press.service`. Het houdt de HTTP-listener op loopback. Een openbare installatie kan TLS-bestanden gebruiken of een HTTPS-reverse-proxy met de openbare `PRESS_BASE_URL` en de CIDR van de proxy in `PRESS_TRUSTED_PROXIES`.

```ini
[Unit]
Description=Opesora Press
After=network.target

[Service]
User=press
Group=press
StateDirectory=press
StateDirectoryMode=0700
Environment=PRESS_DATA_DIR=/var/lib/press
ExecStart=/usr/local/bin/press serve
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Voer `sudo systemctl daemon-reload` en `sudo systemctl enable --now press` uit. Lees de URL voor de eerste start in `/var/lib/press/setup.log` als de servicegebruiker of beheerder. Houd de listener privé terwijl u de site via loopback in gebruik neemt.

## Gegevenslocatie en PostgreSQL

SQLite begint in `.opesora-press/` onder de werkmap. Gebruik `PRESS_DATA_DIR` of `data_dir` in `press.toml` voor een vaste locatie. Houd `press.db`, `setup.key`, `media/` en `themes/` privé. De afbeeldingsvarianten in `variants/` kunnen opnieuw worden gegenereerd. SQLite gebruikt WAL en standaard `synchronous=NORMAL`. Stel `PRESS_SQLITE_SYNCHRONOUS=full` of `[sqlite]` met `synchronous = "full"` in om de WAL bij elke commit weg te schrijven.

Richt voor PostgreSQL een eigen database in en geef de databaserol van Press rechten om daar tabellen en indexen aan te maken. Genereer eenmalig een geheime, willekeurige installatiesleutel van 32 bytes, bijvoorbeeld met `openssl rand -out /var/lib/press/setup.key 32` op Linux of macOS, en beperk de bestandstoegang tot het serviceaccount. Gebruik bij elke start dezelfde sleutel. Een minimale `press.toml` ziet er zo uit.

```toml
db_driver = "postgres"
data_dir = "/var/lib/press"
setup_key_file = "/var/lib/press/setup.key"
```

Stel `PRESS_DATABASE_URL` in de afgeschermde omgeving van de service in op de verbindings-URI van PostgreSQL. Gebruik de SSL-modus die uw databaseserver vereist. U kunt `PRESS_DB_DRIVER=postgres`, `PRESS_DATA_DIR` en `PRESS_SETUP_KEY_FILE` ook volledig in de omgeving instellen. `PRESS_CONFIG` of `serve --config PATH` kiest het TOML-bestand. De gegevensmap bevat nog steeds media, geïnstalleerde thema’s en upgradeback-ups.

## Back-up maken en upgraden

Zie [Press bijwerken](../guide/nl/update.md) voor een lokale SQLite-installatie met standaardpaden. Gebruik bij beheerde upgrades steeds het serviceaccount en de bijbehorende configuratie.

1. Stop alle Press-processen die naar de site schrijven. Bewaar een aparte kopie van de media, geïnstalleerde thema’s, configuratie en installatiesleutel. Gebruik bij SQLite `press backup --output /path/to/new-backup` van het nu geïnstalleerde programma voor een consistente databasesnapshot met media en thema’s. Bewaar de opgeslagen database bij die bestanden.
2. Bewaar bij PostgreSQL een dump in custom-formaat bij de bestanden. Gebruik dezelfde host, poort, gebruiker, database en TLS-instellingen als Press. Als de PostgreSQL-clientinstellingen en een wachtwoordbestand klaarstaan, voert u bijvoorbeeld `pg_dump --host=localhost --port=5432 --username=press --dbname=press --format=custom --no-password --file=press.dump` uit. Automatische back-ups vereisen een compatibele `pg_dump` in het PATH van de Press-service en een PostgreSQL-verbindings-URI in `PRESS_DATABASE_URL` of `database_url`. Gebruik een configuratie voor de clientsleutel zonder inline `sslpassword`.
3. Pak het nieuwe programma uit in een nieuwe map en laat het naar de bestaande configuratie en gegevensmap verwijzen. Voer met die configuratie `press migrate --dry-run` uit om de nummers van openstaande migraties te zien.
4. Start het nieuwe programma. Voordat Press een bestaand schema wijzigt, schrijft het `backups/<UTC timestamp>-pre-0.11.0.db` in de gegevensmap en bewaart het de vijf meest recente automatische databaseback-ups. SQLite gebruikt `VACUUM INTO`. Het `.db`-bestand van PostgreSQL is een dump in custom-formaat. Bij het starten weigert Press een bestaande PostgreSQL-database te migreren als de dump niet kan worden voltooid.
5. Lees het migratielogboek, log in en open een gepubliceerd bericht en de bijbehorende media. Een mislukte migratie draait de transactie terug en vermeldt de opgeslagen back-up. Om na een geslaagde upgrade te herstellen, stopt u Press en zet u het oude programma met de bijbehorende database en bestanden terug. Herstel SQLite in een schone gegevensmap, zodat achtergebleven WAL-bestanden niet op de kopie worden toegepast. Herstel een PostgreSQL-dump met `pg_restore --exit-on-error --dbname=press_restore`, gevolgd door het pad van de dump, in een lege database die voor de site is geconfigureerd.


