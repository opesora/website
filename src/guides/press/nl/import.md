# WordPress-import

Volg voor een eerste overstap [Overstappen van WordPress](../guide/nl/wordpress.md). Daar vindt u ook een lijst met bekende taken en hun namen in Press.

Kies in **Gereedschap → Importeren** een WordPress-XML-export en klik op **Proefimport starten**. Verzoeken via de browser accepteren maximaal 64 MiB. De controle toont de aantallen in de bron, de SHA-256 en een beperkt aantal voorbeelden van bevindingen en mogelijke omleidingen. Het volledige rapport is beschikbaar als JSON Lines. De controle schrijft geen inhoud en maakt geen verbinding met de oorspronkelijke site.

Bij het uitvoeren gaan het gecontroleerde bestand en de controlesom naar een taak. Laat de hostnaam voor media leeg om de import zonder externe downloads uit te voeren. Een goedgekeurde hostnaam staat alleen HTTPS-downloads van die host toe, via de verbindingsfunctie van Press voor openbare adressen, met een tijdslimiet van 15 seconden en maximaal 8 MiB per bestand. Omleidingen worden geweigerd. In het statuspaneel kunt u een mislukte taak opnieuw proberen. De verificatie vergelijkt de inhoud met de gekozen WXR en geeft aantallen items, controlesommen van de genormaliseerde inhoud en voorbeelden van verschillen.

De CLI ondersteunt grote lokale exports en lokale uploads. Een lokale map of zip en een goedgekeurde externe host sluiten elkaar uit.

```sh
press import wordpress garden.xml --dry-run --json
press import wordpress garden.xml --review SHA256 --uploads uploads.zip --json
press import wordpress garden.xml --review SHA256 --approve-host garden.example.test --json
press import verify garden.xml --json
```

De worker slaat inhoud op in delen van maximaal 32 records en schrijft een deel weg voordat een volgend record wordt toegevoegd als de gedecodeerde invoer anders groter dan 8 MiB zou worden. Eén record kan boven deze streefgrootte uitkomen, binnen de recordlimiet van de lezer. De blijvende koppelingstabel identificeert items op genormaliseerde bronsite en bericht-ID. Een item dat mislukt, kan worden gemeld en overgeslagen terwijl latere items doorgaan. Een tweede ronde koppelt onderliggende items waarvan het bovenliggende item later in het bestand stond.

De worker gebruikt kerndiensten voor auteurs en bronrollen, geregistreerde reactiethreads en moderatiestatussen, menu’s, lokale media, eigen termen van Press en toewijzingen van aangepaste taxonomieën. Bestaande accounts met een gelijke gebruikersnaam of gelijk e-mailadres blijven ongewijzigd. Auteurs met een gedeeld of ongeldig e-mailadres krijgen een gereserveerd ongeldig adres. Geïmporteerde accounts met een geldig, uniek e-mailadres kunnen inloggen met ondersteunde phpass-hashes of WordPress-bcrypt-hashes. Bij de eerste keer inloggen wordt het wachtwoord binnen de inlogtransactie opnieuw gehasht. Voor andere accounts moet het wachtwoord worden gereset als er een bruikbaar e-mailadres is. Discussiethreads van gasten en geregistreerde gebruikers doorlopen dezelfde Press-validatie van inhoud en bovenliggende reactie.

Eenvoudige klassieke opmaak en gelijkwaardige Gutenberg-fragmenten worden omgezet in eigen blokken van Press. Overige fragmenten komen in het blok Eigen HTML en geaccepteerde insluit-URL’s gebruiken het blok Insluiten. De worker koppelt uitgelichte afbeeldingen en ondersteunde afbeeldingen in de tekst aan lokale media en herschrijft herkende interne links naar inhoud. Koppelingen van oude routes en afgewezen kandidaten worden vastgelegd. Actieve routes geven een 301 voor een los WordPress-bericht-ID of een geschikt oud pad wanneer de eigen routering geen resultaat vindt. Onherstelbare XML-syntaxis, te grote XML-tokens en te diepe nesting stoppen de scan. Parserposities verwijzen naar de gedecodeerde UTF‑8-stroom.
