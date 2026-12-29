# Accounts en beheer

## Rollen

Open Gebruikers → Rollen om een ingebouwde rol te dupliceren. Vul een rolsleutel, naam en rechten in. De sleutel blijft gelijk als de weergavenaam verandert. Wijs de nieuwe rol toe via Gebruikers. Een aangepaste rol kan worden verwijderd zodra alle gebruikers met die rol een andere rol hebben gekregen. Press beschermt ingebouwde rollen en vereist een actieve beheerder voor herstel.

Wanneer u een rol opslaat of een gebruiker een andere rol geeft, wordt het CSRF-token van de betrokken sessie vernieuwd. Browsersessies en applicatietokens worden aan de actuele rechten getoetst. Applicatietokens behouden hun oorspronkelijke scope.

## Profiel en tweestapsverificatie

In Profiel kunnen medewerkers een biografie en website invullen en kiezen of de openbare pagina de eigen weergavenaam of de gebruikersnaam toont. De meegeleverde thema’s tonen deze gegevens in auteursarchieven.

Zie [Gebruikers en rollen](../guide/nl/people.md) voor het instellen en [Veelvoorkomende problemen](../guide/nl/problems.md) voor herstel. Lezers kunnen de verificatie instellen op hun accountpagina.

De authenticator gebruikt RFC 6238 met stappen van 30 seconden en een kloktolerantie van één stap naar beide kanten. Het aantal foutieve codes wordt per account en IP-adres beperkt.

Onder Gereedschap → Sitestatus staat de verplichting voor de hele site voor rollen die publiceren of gebruikers beheren. Deze geldt vanaf de volgende keer dat deze gebruikers inloggen. Bestaande applicatietokens blijven hun toegewezen scopes gebruiken.

De site-eigenaar kan een verloren authenticator resetten door op de host `press user reset-2fa EMAIL` uit te voeren. Selecteer bij een netwerk de site met `--site HOST`. De opdracht trekt bestaande browsersessies in, verwijdert de authenticator en de herstelcodes en legt de reset vast in het auditlogboek van de site. Elke geauditeerde actie vanaf de opdrachtregel, waaronder wijzigingen van codefragmenten, rollen en gebruikers en bulkbewerkingen, wordt vastgelegd met de actor `cli:` gevolgd door de gebruikers-ID van de operator. Bulkbewerkingen en het ongedaan maken daarvan leveren per gewijzigd item één vermelding `item.bulk` of `item.bulk_undo` op. Gebruikers voor wie de verplichting geldt, stellen de verificatie opnieuw in wanneer ze de volgende keer inloggen.

Als tweestapsverificatie nodig is, geeft het REST-sessie-endpoint HTTP 202 en een ondoorzichtige `challenge` terug nadat het wachtwoord is geaccepteerd. Een niet-lege `key` is het Base32-geheim voor de verplichte instelling. Stuur de challenge en `code` in een tweede POST naar hetzelfde endpoint met de geconfigureerde Origin. Na een geslaagde instelling krijgt u de tien `recovery_codes` met HTTP 200 en een sessiecookie. Andere geslaagde aanmeldingen geven HTTP 204 met de sessiecookie.

## Status en audit

Gereedschap → Sitestatus controleert de verbinding met en versie van de database, de vrije ruimte op het gegevensvolume, recente back-ups en SMTP-bezorgingen, achterstallige taken in de wachtrij, mislukte taken, recente plug-infouten, de canonieke origin en HTTPS, en openstaande migraties. Elke controle meldt de status en eventueel benodigde actie. Gebruik `press health --json` voor hetzelfde rapport op de host. Geef voor een netwerksite `--site HOST` op.

Gereedschap → Auditlogboek toont de 100 meest recente overeenkomende gebeurtenissen binnen de bewaartermijn. Filter op actor-ID, actie, object of UTC-datums. De eigenaar en rollen met `audit.read` kunnen het logboek bekijken. Acties zoals rolwijzigingen, profielbewerkingen en resets van tweestapsverificatie hebben vaste namen. De bewaartermijn van het auditlogboek is standaard 90 dagen en kan 30 tot 3650 dagen zijn. Net als bij de verplichte tweestapsverificatie kunnen alleen site-eigenaren dit wijzigen. De geplande accountopschoning verwijdert verlopen vermeldingen.

Het dashboard toont concepten, recente auditactiviteit voor rollen met toegang, een statusoverzicht voor sitebeheerders en het aantal openstaande reacties voor moderatoren.

## Releasefeed

De URL van de releasefeed is standaard leeg. Wanneer een eigenaar onder Sitestatus een HTTPS-URL voor de releasefeed invult, wordt de feed bij een bezoek aan het dashboard per site hooguit eens per 24 uur gecontroleerd. De feed moet HTTP 200 teruggeven met een JSON-object van maximaal 4 KiB.

```json
{
  "version": "0.10.0",
  "notes_url": "https://releases.example.test/press/0.10.0"
}
```

De versie bestaat uit drie numerieke delen. De URL van de versie-informatie moet HTTPS gebruiken. Voor het verzoek gelden de regels van Press voor uitgaand verkeer. Privé-endpoints en omleidingen worden geblokkeerd. De eigenaar ziet een melding wanneer de versie in de feed nieuwer is dan de draaiende release. De operator installeert updates.
