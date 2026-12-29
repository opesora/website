# Press-CLI

Voer `press help`, `press help content` of `press help content update` uit voor de syntaxis van opdrachten. Voeg `--config FILE` toe aan een opdracht om een bepaalde site te gebruiken. Press gebruikt standaard de site-eigenaar. Lokale operators kunnen met `--as LOGIN` een ander actief account kiezen. De opdracht wordt dan uitgevoerd met de rechten van dat account. Als een site via de CLI is opgezet, is de standaard de oudste actieve beheerder.

Voeg in een netwerk `--site HOST` toe aan opdrachten die met de gegevens van één site werken. Zo wijzigt `press option set --site second.example.com site.title '"Second site"'` de titel van de tweede site. Gebruik `press network` en `press site` voor het beheer van het hele netwerk.

Voeg `--json` toe voor compacte JSON op stdout en een REST-probleemobject op stderr wanneer een opdracht mislukt. Zonder deze optie tonen lijstopdrachten tabellen en fouten een korte samenvatting. De exitcodes zijn 0 voor succes, 1 voor onjuist gebruik of ongeldige invoer, 2 voor een ontbrekende resource, 3 voor een conflict, 4 voor geweigerde authenticatie of rechten en 5 voor andere fouten.

## Inhoud en media

```sh
press content list --type post --status draft --q launch --limit 10 --json
press content get ITEM_UUID
press content create --title "Launch notes" --slug launch-notes --body notes.md --json
press content update ITEM_UUID --body - --format blocks < notes.json
press content translate ITEM_UUID --language uk
press content lock ITEM_UUID --lease LEASE_UUID
press content unlock ITEM_UUID --lease LEASE_UUID
press content trash ITEM_UUID --json
press content restore UNDO_UUID
press content export ITEM_UUID --format blocks > notes.json
press media import image.png --alt "Launch illustration"
```

De lijst accepteert `--type`, `--status`, `--visibility`, `--q`, `--cursor`, `--sort`, `--term`, `--term-mode`, `--field`, `--author`, `--parent`, `--updated-after`, `--updated-before`, `--limit`, `--exclude-trash` en `--include-labels`. Geef met `--term` term-UUID’s op, gescheiden door komma’s, en kies met `--term-mode` voor `and` of `or`. Herhaal `--field KEY=VALUE` voor meerdere velden en gebruik `--sort field.KEY` om op een veld te sorteren. Geef de cursor op die de vorige pagina heeft teruggegeven. De opdracht voor de prullenbak geeft een UUID terug waarmee u de actie 15 minuten lang ongedaan kunt maken.

Bij het aanmaken zijn het type `post` en de status concept standaard. Aanmaken en bijwerken accepteren ook `--patch FILE` voor een JSON-object met REST-itemvelden. Gebruik `-` voor stdin bij `--patch` of `--body`. Kies per opdracht één invoer via stdin. Gebruik blok-JSON om inhoud volledig te behouden. De Markdown-import ondersteunt koppen, alinea’s en omheinde codeblokken. De Markdown-export ondersteunt deze blokken met gewone tekst zonder opmaak.

`content translate` kopieert de opgeslagen blokken, velden, termen en uitgelichte afbeelding naar een gekoppeld concept in een andere ingeschakelde taal. Het concept krijgt een beschikbare slug op basis van de brontitel, getranslitereerd voor het Oekraïens. Maak de vertaling af voordat u publiceert. De actie **Vertaling publiceren** in de editor markeert de vertaling bij het opslaan meteen als voltooid.

Gebruik dezelfde door de client gegenereerde lease-UUID om een bewerkingsvergrendeling te vernieuwen. Leases verlopen na 45 seconden. Gebruik `--take-over` om een andere actieve lease te vervangen. Voor het schrijven van items is nog steeds de actuele itemversie nodig.

Site-eigenaren kunnen `press snippets get` en `press snippets set --head FILE --footer FILE` gebruiken. Geef alleen de bestanden op voor de velden die u wilt wijzigen. Een leeg bestand maakt het veld leeg. Gebruik op een netwerk `--site HOST`.

Gebruik `press backup --output NEW_DIRECTORY` om een SQLite-snapshot of een PostgreSQL-dump met media en thema’s te schrijven. PostgreSQL vereist een compatibele `pg_dump` in PATH. Voeg op een netwerk `--site HOST` toe om de site te kiezen en de dump tot het schema van die site te beperken. Het beheerscherm bewaart beheerde back-ups in de gegevensmap van de gekozen site en biedt een zipdownload aan.

## Accounts, opties, taken en tokens

| Opdracht | Gebruik |
| --- | --- |
| `user list` | Toont gebruikers. |
| `user create --login LOGIN --email EMAIL [--name NAME] [--role ROLE]` | Leest het eerste wachtwoord van de eerste regel van stdin. De standaardrol is abonnee. Een lege database kan met een beheerder worden opgezet. |
| `user set-role USER_UUID ROLE` | Stelt de rol van een gebruiker in. |
| `user reset-link USER_UUID` | Toont een link voor eenmalig gebruik die één uur geldig is. Deze opdracht verstuurt geen e-mail. |
| `option get KEY`, `option set KEY JSON_VALUE`, `option list` | Leest en wijzigt site-instellingen. Zet JSON-tekenreeksen tussen aanhalingstekens zoals uw shell dat vereist. |
| `cron list`, `cron run JOB` | Toont geplande taken of zet op basis van de planningssleutel een directe uitvoering in de wachtrij. De serverworker voert de taak uit. |
| `token create --label LABEL --scope SCOPE[,SCOPE...] [--expires 24h]` | Geeft een token met beperkte scopes uit en toont het geheim één keer. De standaardgeldigheid is 30 dagen. |
| `token list`, `token revoke TOKEN_UUID` | Toont uw tokens met scopes, laatste gebruik en intrekkingsgeschiedenis, of trekt een token in. Oudere tokens tonen scopes die uit hun opgeslagen rechten zijn afgeleid. |
| `cache clear` | Zet het legen van de paginacache op de draaiende server in de wachtrij. Een inactieve worker controleert binnen vijf seconden of de taak er is. |
| `plugin install ZIP` | Installeert een zipbestand als inactieve plug-in. Om in één stap te installeren of bij te werken en te activeren, geeft u `--approve` op met de rechten, endpoints en diensten waar het pakket om vraagt. |
| `plugin activate ID` | Als u deze opdracht zonder rechten opnieuw uitvoert voor een actieve plug-in, slaagt de opdracht en blijven de goedkeuringen behouden. Geef bij de eerste activering de exacte rechten uit het manifest op in `--grants` en de uitgaande URL’s in `--endpoints`, als lijsten gescheiden door komma’s. Vermeld dienstadressen in `--services`. Schrijf voor een adres uit een instelling `setting:NAME/PATH`. Gebruik `--reclaim` om vermelde inhoudstypen uit een eerdere installatie goed te keuren. |
| `plugin deactivate ID`, `plugin remove ID` | Deactiveert of verwijdert een plug-in. Met `--keep-data` blijven bij het verwijderen de gegevens van de plug-in bewaard. |
| `plugin test DIRECTORY` | Voert de hooks uit het manifest lokaal uit met synthetische gegevens. |

De scopenamen zijn `content:read`, `content:write`, `content:publish`, `media:write`, `comments:moderate`, `settings:manage`, `users:manage` en `plugins:manage`. Uitgegeven rechten zijn beperkt tot de rechten die de genoemde gebruiker heeft. Aanmaken en bijwerken accepteren `--token TOKEN` in plaats van `--as`.

## Herstellen

Stop de site en laat een herstelconfiguratie naar een nieuwe gegevensmap verwijzen. Geef een vertrouwde back-upmap of het back-upbestand van de database op bij `press restore BACKUP --config FILE`. Een map, of een `.zip`-bestand uit **Gereedschap → Back-ups** of externe opslag, bevat ook de media en thema’s als die aanwezig zijn. Een los databasebestand herstelt alleen de database.

Stel voor een versleutelde kopie (`.zip.sealed`) `PRESS_BACKUP_PASSPHRASE` in op de bijbehorende wachtzin. Bij het herstellen worden bestanden naast de nieuwe gegevensmap uitgepakt. Zorg dus voor vrije ruimte voor twee kopieën van de site.

SQLite-back-ups worden vóór de migratiecontroles bij het starten gekopieerd en gecontroleerd op database-integriteit en consistentie van refererende sleutels. PostgreSQL vereist een lege doeldatabase, een `press.dump` in custom-formaat en `pg_restore` in PATH. De dump wordt in één transactie toegepast, gevolgd door de normale migraties bij het starten en de controle op een beheerder van de herstelde site.

Zie [MCP-configuratie](mcp.md) om `press mcp` als lokale toolserver uit te voeren.
