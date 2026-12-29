# Overstappen van WordPress

Laat WordPress tijdens de test draaien. U hebt toegang nodig tot beide beheeromgevingen.

## 1. Inhoud exporteren

Exporteer in WordPress via Gereedschap → Exporteren alle inhoud als XML. Bewaar dit bestand privé. [Installeer Press](install.md) voor de test op een lege site of [maak eerst een back-up](backups.md).

## 2. De import vooraf controleren

Open **Gereedschap** → **Importeren**. Kies het bestand bij **WordPress-XML-export** en klik op **Proefimport starten**. Vergelijk de aantallen onder **Rapport van de proefimport** met het origineel. Bewaar het rapport via **Rapport downloaden**. Lees de meldingen en test voorgestelde doorverwijzingen later afzonderlijk.

![Proefimport van WordPress zonder externe mediaserver](images/wordpress-review.png)

## 3. Importeren en vergelijken

1. Laat **Goedgekeurde HTTPS-hostnaam voor media** leeg voor de test. Press downloadt dan geen externe media. Lees vóór de verhuizing de [informatie over media](../../nl/import.md).
2. Klik eenmaal op **Gecontroleerde import uitvoeren**. Wacht op het resultaat en bekijk via **Importresultaten downloaden** wat is overgeslagen.
3. Kies met hetzelfde bestand **Geïmporteerde inhoud verifiëren**. Vergelijk de aantallen berichten en pagina’s.
4. Zoek bekende titels onder **Berichten** en **Pagina’s**. Test oude paden zoals `/?p=40` in een privévenster op de nieuwe site. Controleer afbeeldingen en links. [Ontbrekende doorverwijzingen instellen](sharing.md#2-oude-adressen-doorsturen).

## 4. Bekende taken terugvinden

| In WordPress | In Press |
| --- | --- |
| Berichten → Post toevoegen | **Berichten** → **Nieuw toevoegen** |
| Pagina's → Pagina toevoegen | **Pagina’s** → **Nieuw toevoegen** |
| Media → Bibliotheek | **Media** |
| Berichten → Categorieën | **Categorieën** |
| Berichten → Tags | **Tags** |
| Reacties | **Reacties** |
| Uiterlijk → Thema's | **Weergave** |
| Uiterlijk → Menu's | **Weergave** → **Menu’s** |
| Gebruikers → Alle gebruikers | **Gebruikers** |
| Instellingen → Algemeen | **Instellingen** → **Algemeen** |

Stop vóór de verhuizing met bewerken in WordPress. Importeer de laatste export op een lege doelsite. Press kan eerder geïmporteerde ID’s overslaan.

Ga verder met [de site online zetten](go-live.md).
