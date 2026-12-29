# Zoekmachines, delen en statistieken

Kies welke informatie u aanbiedt bij het delen van een bericht. Andere diensten bepalen zelf wat ze weergeven.

## 1. Het voorbeeld voorbereiden

Open **Document** in het [bericht](write-a-post.md). Schrijf bij **Metabeschrijving** een korte beschrijving voor zoekmachines en bij **Beschrijving voor sociale media** een tekst voor sociale media. Kies via **Afbeelding voor sociale media kiezen** een [afbeelding](media.md) en controleer het voorbeeld. Publiceer en controleer het adres.

![Beschrijving en afbeelding voor sociale media](images/sharing.png)

## 2. Oude adressen doorsturen

Open **Gereedschap** → **Omleidingen** → **Omleiding toevoegen**. Vul bij **Oud adres** het oude pad in en bij **Nieuw adres** het nieuwe pad. Kies **Omleiding opslaan**. Test de oude link in een privévenster. [Meer informatie](../../nl/install.md#oude-adressen-omleiden).

## 3. Desgewenst Google-diensten koppelen

Controleer eerst de [privacyinstellingen](privacy.md). Kies onder **Plugins** de plug-in voor Google Analytics en Search Console. Controleer de rechten vóór activering. Vul de meet-ID en verificatiecode in. Kies **Plugininstellingen opslaan** en [test de toestemming](privacy.md#2-toestemming-controleren). [Handleiding voor de plug-in](../../nl/plugins/google.md).

## 4. Bestanden voor zoekdiensten beheren

Open als beheerder **Instellingen** → **Zoeken en vindbaarheid**. Het voorbeeld toont niet-opgeslagen wijzigingen. U slaat de drie tabbladen tegelijk op.

![Keuze van inhoudstypen en archieven met een voorbeeld van de sitemap](images/discovery.png)

1. Laat onder **Sitemap** de optie **XML-sitemaps maken** ingeschakeld. Kies inhoudstypen en taxonomiearchieven. Controleer **Voorbeeldadressen** en gebruik **Adres kopiëren** om de index bij een zoekmachine in te dienen. Schakelt u de sitemap uit, dan verdwijnen de index, de deelbestanden en de verwijzingen in `robots.txt`.
2. Bewerk in `robots.txt` de **Regels voor crawlers**. Begin met `User-agent: *` en voeg bijvoorbeeld `Disallow: /voorbeeld/` toe. U kunt ook afzonderlijke AI-crawlers selecteren. Vermeld dezelfde naam niet ook in de tekst. **Standaardregels herstellen** herstelt dit tabblad. De regels zijn openbare verzoeken aan crawlers. Gebruik de privé-instelling voor vertrouwelijke inhoud.
3. Schakel in `llms.txt` de optie **llms.txt publiceren voor alle inhoudstalen** in. Vul een openbare **Sitebeschrijving** in. Kies **Sectie toevoegen**, geef de sectie een titel en selecteer via **Uitgelichte link toevoegen** gepubliceerde inhoud. Zoek oudere berichten op titel. Herhaal dit per taal. Privéberichten, beveiligde inhoud, inhoud voor leden, items met noindex, uitgesloten typen en lege secties worden overgeslagen.
4. Kies **Instellingen opslaan**. Controleer de links in een privévenster. Voor de standaardtaal gelden `/sitemap.xml` en `/llms.txt`. Is Nederlands een extra taal, dan gelden `/nl/sitemap.xml` en `/nl/llms.txt`. Alle talen delen `/robots.txt`.
