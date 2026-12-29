# Press installeren en inloggen

Begin op uw eigen computer. Alleen daar is de site bereikbaar. U hoeft geen aparte database of webserver te installeren.

## 1. Het bestand uitpakken

Kies het bestand voor uw computer.

| Computer | Bestand |
| --- | --- |
| Windows | `press-0.11.0-windows-amd64.zip` |
| Mac met een Apple chip | `press-0.11.0-darwin-arm64.tar.gz` |
| Mac met een Intel chip | `press-0.11.0-darwin-amd64.tar.gz` |
| Linux | `press-0.11.0-linux-amd64.tar.gz` |
| Linux op ARM | `press-0.11.0-linux-arm64.tar.gz` |

[Controleer het bestand](../../nl/install.md#downloaden-en-controleren) en pak het uit in een nieuwe map, bijvoorbeeld `my-site`. Press bewaart hier ook uw gegevens.

## 2. Press starten

Open een terminal in die map. Klik in Windows 11 met de rechtermuisknop op een lege plek en kies ‘Openen in Terminal’.

Windows (PowerShell)

`.\press.exe serve`

macOS en Linux

`./press serve`

Druk op Enter en laat het venster open.

## 3. Een account aanmaken

Kopieer het volledige adres na `Setup URL:` naar uw browser. Houd het geheim. Iedereen met dit adres kan de site instellen.

1. Vul **Gebruikersnaam** en **E-mail** in.
2. Kies voor **Wachtwoord** 15 tot 128 tekens, bijvoorbeeld een paar losse woorden.
3. Vul **Sitetitel** in en kies **Beheerder aanmaken**.

![Installatie met gebruikersnaam, e-mailadres, wachtwoord en sitetitel](images/setup.png)

## 4. Een startpunt kiezen

Met **Leeg** begint u zonder inhoud. **Schrijversblog** en **Bedrijf** bevatten voorbeeldteksten en afbeeldingen. U kunt alleen een sjabloon kiezen zolang de site leeg is. Klik op **Doorgaan**. Bij een sjabloon gaat u via **Dashboard** naar het beheer.

Ga verder met [uw eerste site](first-site.md).

![Keuze uit een lege site, schrijversblog en bedrijf](images/choose-a-starter.png)

## Press stoppen en opnieuw inloggen

Druk in de terminal op Ctrl+C. Start opnieuw met dezelfde opdracht in dezelfde map. In een andere map krijgt u een andere site. Open `http://127.0.0.1:8080/admin/`.

## Problemen bij het starten

Controleer of Press nog draait. Open voor een nieuwe installatielink een tweede terminal in dezelfde map en voer `.\press.exe setup-link --rotate` of `./press setup-link --rotate` uit. Bij `listen tcp` kan de poort bezet zijn. Voeg na `serve` de optie `--addr 127.0.0.1:8090` toe en vervang 8080 in de adressen door 8090.
