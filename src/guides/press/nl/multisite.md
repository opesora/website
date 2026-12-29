# Multisite

Multisite moet u zelf inschakelen. Eén Press-proces bedient de geregistreerde hostnamen en opent voor elke site een aparte applicatie. Gebruikers, aanmeldingen, sessies, media, thema’s, plug-ins, geplande taken en e-mail horen bij die applicatie.

## Een netwerk inschakelen

Stop het bestaande Press-proces en voer daarna deze opdrachten uit met de bestaande configuratie.

```sh
press network enable --hostname one.localhost
press serve
```

`network enable` toont de sleutel van de netwerkeigenaar één keer. Houd deze geheim. Log met die sleutel in via `/network/` op de origin van de eerste site. De huidige database, gegevensmap en gebruikers van de eerste site blijven op hun plaats. Laat `--hostname` weg om de hostnaam uit de geconfigureerde origin te gebruiken. Gebruik bij ingeschakelde multisite een geregistreerde hostnaam voor statuscontroles.

Het netwerkregister en de operatorsessies staan in `network/registry.db` onder de oorspronkelijke gegevensmap. Beperk de toegang tot die map. De sleutel van de netwerkeigenaar staat los van de inloggegevens van de beheerders van elke site. HTTPS-multisite gebruikt `__Host-press_session` en `__Host-press_network_owner`. Bij bestaande HTTPS-sessies van vóór deze wijziging moet opnieuw worden ingelogd. HTTP-ontwikkeling via loopback blijft de host-only cookienamen zonder voorvoegsel gebruiken. Lokale operatoropdrachten gebruiken de toegang van het besturingssysteem tot de gegevensmap en, bij PostgreSQL, de geconfigureerde inloggegevens van de database.

Geef elke site een DNS-record en neem de hostnaam op in de TLS-configuratie. Press gebruikt het schema en de poort van de geconfigureerde origin voor alle sites, ook voor links die door taken worden gegenereerd. Als een vertrouwde proxy TLS afhandelt, configureert u `PRESS_TRUSTED_PROXIES`. Laat de proxy `X-Forwarded-Host` overschrijven met de effectieve hostnaam, elke door de client meegestuurde waarde weggooien en het effectieve protocol instellen. Een verzoek waarbij de doorgestuurde hostnaam aan een bestaande waarde is toegevoegd, wordt geweigerd. Een verzoek aan een niet-geregistreerde hostnaam geeft HTTP 404.

Gebruik bij PostgreSQL een verbindings-URI met één schema in `search_path`. Als dit ontbreekt, gebruikt Press `public` en controleert het bij het inschakelen of de huidige standaard daar al naar verwijst. Secundaire sites gebruiken gegenereerde schema’s in dezelfde database. De databaserol moet schema’s kunnen aanmaken en er eigenaar van kunnen zijn. Reserveer in `max_connections` maximaal **18 PostgreSQL-verbindingen per actief netwerk**: 16 voor vier geladen applicaties, één voor de periodieke controle op werk en één voor het gebruiksoverzicht van het netwerk. Houd ruimte over voor beheer, andere processen en CLI-opdrachten. Upgrades bij het starten worden na elkaar uitgevoerd. Installeer compatibele `pg_dump`- en `pg_restore`-clients voor back-ups en upgrades. Bestanden en gegenereerde installatiesleutels van secundaire sites staan bij beide drivers in `network/sites/<site-id>/`.

## Sites beheren

Maak een site aan in het netwerkscherm of via de CLI.

```sh
press site create --hostname two.localhost --title "Field Notes" --email editor@example.test
press setup-link --site two.localhost
press site list
press site suspend two.localhost
press site resume two.localhost
press site remove two.localhost --keep-data
```

Deel de geheime installatielink met de eerste eigenaar. Het installatieformulier gebruikt het e-mailadres dat bij het aanmaken is geregistreerd. Gebruik `setup-link --site HOST --rotate` om een nieuwe link uit te geven. Elke eigenaar maakt en beheert de gebruikers van de eigen site.

Als u een site schorst, worden nieuwe verzoeken geweigerd en wordt de applicatie afgesloten zodra het lopende werk is afgerond. Het netwerkscherm toont de levenscyclusstatus, of de applicatie is geladen en het aantal bytes in de lokale map. Bij de lokale bytes zijn SQLite-bestanden inbegrepen. Bij PostgreSQL toont het scherm ook het aantal databasebytes van het siteschema. Met Verwijderen en gegevens bewaren blijven de reservering van de hostnaam, de database en de bestanden behouden. Om de hostnaam vrij te geven en de database en bestanden definitief te verwijderen, stopt u Press en voert u `press site remove HOST --delete-data` uit. De eerste site kan worden geschorst, maar niet verwijderd.

Het netwerk houdt maximaal vier applicaties geladen, met per applicatie acht gelijktijdige gastslots en twee workers voor blijvende taken. Lopende verzoeken, gastaanroepen van plug-ins en workerbatches houden een applicatie geladen totdat ze klaar zijn. De periodieke controle kan een applicatie ontladen zodra verzoeken en werk zijn afgerond en er twee minuten lang geen verzoek of wekactie is geweest. De applicatie wordt opnieuw geladen bij een verzoek of wanneer de netwerkcontrole werk vindt dat aan de beurt is. Een koud verzoek kan een site verdringen zodra de verzoeken en het werk daarvan zijn afgerond. Het netwerk staat een piek van vier koude starts toe en vult er één per seconde aan. Per client-IP-adres staat het drie koude starts in een piek toe, vult het er één per twee seconden aan en zijn twee lopende verzoeken toegestaan waarvoor een koude applicatie nodig was. Wanneer de toelating wordt beperkt, geeft Press HTTP 503 met `Retry-After` terug.

SMTP-instellingen worden in het beheer van elke site geregeld. Zet het SMTP-wachtwoord voor een secundaire site in `smtp.password` in de gegevensmap van die site en beperk de bestandstoegang tot de Press-operator. Laad de site opnieuw nadat u het bestand hebt gewijzigd. De primaire site gebruikt `PRESS_SMTP_PASSWORD`.

## Upgrades, back-ups en exports

Stop oude Press-programma’s voordat u het nieuwe programma op dezelfde schema’s start. De sleutels voor advisory locks zijn in deze release gewijzigd. Oude en nieuwe programma’s stemmen migraties, typeroutes en het bewaren van het postvak uit daarom niet op elkaar af.

Bij het starten worden openstaande migraties per site onafhankelijk toegepast. Bestaande sites krijgen vóór de migratie een eigen back-up onder `backups/` in hun sitemap. Een ongeldige siteconfiguratie of een blijvende migratiefout schorst die site. Het serverlogboek vermeldt de hostnaam en oorzaak. Tijdelijke fouten bij het openen geven HTTP 503 met `Retry-After`. Het volgende koude verzoek of de volgende wekactie voor werk kan het opnieuw proberen na de wachttijd, die bij één seconde begint en tot 30 seconden oploopt.

```sh
press backup --site two.localhost --output /path/to/field-notes-backup
press export wxr --site two.localhost
press export status JOB --site two.localhost
press export download JOB /path/to/field-notes.xml --site two.localhost
```

Voer elke exportbewerking met dezelfde hostnaam uit. Een netwerkback-up bevat de geselecteerde SQLite-database of het PostgreSQL-schema, lokale media en thema’s en de back-upidentiteit van de site. Bewaar het netwerkregister en de door de operator beheerde geheimen apart.

Schors voor het herstellen de geselecteerde site en stop het netwerkproces. Gebruik een back-up die met `backup --site` voor diezelfde site is gemaakt, of een bestand uit **Gereedschap → Back-ups** of externe opslag. Voeg na het opnieuw opbouwen van een netwerk eerst de site met dezelfde hostnaam weer toe. Kies een beheerder uit de back-up.

```sh
press restore /path/to/field-notes-backup --site two.localhost --as owner
press site resume two.localhost
press serve
```

Bij het herstellen wordt het netwerk exclusief vergrendeld voor onderhoud en worden bestanden klaargezet voordat ze worden geïnstalleerd. Bij PostgreSQL wordt het oude schema tijdelijk hernoemd en wordt de back-up hersteld in een nieuwe namespace onder de oorspronkelijke naam van de site. Als het proces tijdens het herstellen wordt onderbroken, houd het netwerk dan gestopt terwijl u de map met klaargezette bestanden en het behouden schema of de behouden bestanden controleert.
