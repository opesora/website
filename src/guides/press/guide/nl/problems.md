# Veelvoorkomende problemen

Kies het probleem dat u tegenkomt.

## Wachtwoord vergeten

Open `/account/sign-in` → **Wachtzin vergeten?**. Vul het e-mailadres van uw account in en kies **Herstellink sturen**. Open de link in uw inbox. Vul een nieuwe wachtzin in en kies **Nieuwe wachtzin opslaan**. Log opnieuw in via `/admin/`. Vraag bij ontbrekende mail een andere beheerder de bezorging te controleren.

## Authenticator kwijt

Log in met uw wachtwoord en een ongebruikte herstelcode. Streep de code door. Bent u ook de codes kwijt, vraag de eigenaar dan om [herstel](../../nl/accounts.md#profiel-en-tweestapsverificatie). Andere sessies worden beëindigd. [Stel de app opnieuw in](people.md#3-tweestapsverificatie-instellen).

## De site controleren

Open **Gereedschap** → **Sitestatus**. Kies **Opnieuw controleren**. Lees de waarschuwingen en controleer na elke wijziging opnieuw.

![Resultaten van de sitecontrole](images/health.png)

## E-mail komt niet aan

Controleer onder **Instellingen** → **E-mailinstellingen** de SMTP-server, poort, TLS, afzender en gebruikersnaam. Laat het [wachtwoord veilig instellen](../../nl/install.md#e-mail-en-lezers). Sla de instellingen op en stuur uzelf een testbericht. Kies **Gereedschap** → **Postvak uit** → **Postvak uit vernieuwen**. Een verzendbevestiging betekent dat de maildienst het bericht heeft geaccepteerd. Controleer het adres en de spammap. Houd herstellinks geheim.

## Upload mislukt

Controleer onder **Media** de maximale bestandsgrootte. Open het bestand lokaal. Lege bestanden worden geweigerd. Verklein te grote bestanden en probeer opnieuw via **Bestanden kiezen**.

## Problemen na activering

[Herstel het vorige thema](themes.md#1-een-ander-thema-proberen) of kies onder **Plugins** bij de laatst geactiveerde plug-in **Deactiveren**. Controleer de pagina in een privévenster. Noteer naam, adres en tijdstip voor de beheerder. Zie bij geplakte code de [veilige modus](../../nl/install.md#veilige-modus). [Woordenlijst](glossary.md).
