# Press bijwerken

Deze stappen gelden voor een lokale SQLite-installatie. Gebruik bij hosting, PostgreSQL, een service of een aparte gegevensmap de [serverinstructies](../../nl/install.md#back-up-maken-en-upgraden).

## 1. Terugkeer voorbereiden

1. Noteer het adres van een bericht. Stop alle bewerkingen en [maak een back-up](backups.md) buiten de sitemap.
2. [Controleer de download](../../nl/install.md#downloaden-en-controleren). Pak het nieuwe programma uit in een nieuwe map. Start het nog niet.
3. Stop het oude programma met Ctrl+C. Wacht op de opdrachtprompt. Toon verborgen bestanden en kopieer de hele map `.opesora-press` naast het nieuwe programma. Controleer `press.db`, de installatiesleutel en de media. Laat het origineel intact.

## 2. De update testen

Voer in de nieuwe map `.\press.exe migrate --dry-run` of `./press migrate --dry-run` uit. Stop bij fouten. Start anders `.\press.exe serve` of `./press serve`. Press werkt de database bij tijdens het starten. Verschijnt er een nieuw installatieadres, stop Press dan en controleer de kopie.

Log in via `/admin/`. Kies **Gereedschap** → **Sitestatus** → **Opnieuw controleren**. Controleer openstaande migraties en fouten en bekijk de tekst, afbeeldingen en opmaak van het bericht. Start voortaan vanuit de nieuwe map als alles werkt.

## 3. Terug naar de oude versie

Stop het nieuwe programma en bewaar de map. Start de oude versie uitsluitend met de oorspronkelijke database. Controleer het bericht opnieuw. Wijzigingen uit de nieuwe kopie ontbreken hier.
