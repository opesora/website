# De site online zetten

Test de site op uw eigen HTTPS-adres voordat u de link deelt.

## 1. Een afgeschermde kopie maken

1. Kies een adres zoals `https://www.example.com`. Spreek af wie de DNS-instellingen kan wijzigen en terugzetten. Noteer het adres van een [gepubliceerd bericht](write-a-post.md).
2. Pauzeer alle wijzigingen en [maak een back-up](backups.md). Bewaar het zipbestand op een ander apparaat.
3. Geef de [serverinstructies](../../nl/install.md#als-linux-service-uitvoeren) aan uw hostingprovider. Laat Press stoppen voordat de gegevensmap wordt gekopieerd. Gebruik hetzelfde type database en kopieer de media, thema’s en `backups/managed`. Draag de oorspronkelijke installatiesleutel veilig over. Bewaar het origineel.

## 2. Het domein koppelen

Bewaar het oude DNS-record. Wijzig in overleg met uw provider alleen het record voor de website. Laat de mailrecords ongemoeid.

Laat de provider een certificaat met automatische verlenging instellen en HTTP naar HTTPS doorsturen. Bij een reverse proxy bevat `PRESS_BASE_URL` het openbare adres. Beperk `PRESS_TRUSTED_PROXIES` tot het netwerk van de proxy en houd de Press-poort privé.

Ziet u een certificaatwaarschuwing, een andere site of het installatiescherm? Voer geen wachtwoord in. Laat het domein, certificaat en de gegevensmap controleren.

## 3. Een testbericht sturen

1. Log in via `/admin/`. Download onder **Gereedschap** → **Back-ups** met **Downloaden** de back-up van vóór de verhuizing. Ontbreekt die, controleer dan de kopie met uw provider.
2. Open **Instellingen** → **E-mailinstellingen**. Neem **SMTP-host**, **Poort** en **TLS** over van de provider. Vul bij **E-mailadres afzender** een toegestaan adres in en zo nodig de SMTP-gebruikersnaam. Laat het [wachtwoord veilig instellen](../../nl/install.md#e-mail-en-lezers). Kies **E-mailinstellingen opslaan**.
3. Vul uw adres in bij **Testontvanger** en kies **Testbericht verzenden**. Controleer via **Gereedschap** → **Postvak uit** → **Postvak uit vernieuwen** de verzending en kijk in uw inbox. [Hulp bij bezorgproblemen](problems.md#e-mail-komt-niet-aan).

## 4. De site controleren voor de aankondiging

Maak onder **Gereedschap** → **Back-ups** een nieuwe back-up en download deze. Open **Gereedschap** → **Sitestatus** → **Opnieuw controleren**. Controleer het adres, HTTPS, de e-mailbezorging en de laatste back-up.

Open de startpagina in een privévenster via HTTP. Controleer de doorverwijzing naar HTTPS en het bericht ook op een telefoon. Bij `/admin/` moet u inloggen. Los waarschuwingen op vóór de aankondiging. Herstel zo nodig samen het oude DNS-record. Bewaar nieuwe berichten en wijzigingen van beide kopieën.

![Controles voor HTTPS, e-mailbezorging en back-up](images/launch-health.png)
