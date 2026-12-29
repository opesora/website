# Back-ups

Oefen op een testsite. Herstel vervangt de database, media en thema’s, inclusief wijzigingen sinds de back-up.

Ook na een [domeinwijziging](go-live.md) kunt u eerdere back-ups van deze site downloaden en terugzetten. Ontbreekt er een, laat dan de oorspronkelijke installatiesleutel, het type database en `backups/managed` controleren. Press slaat back-ups over die niet aan de site gekoppeld kunnen worden. Bewaar uw afzonderlijke zipbestand.

## 1. Het schema controleren

Open als eigenaar **Gereedschap** → **Back-ups** → **Back-upinstellingen**. Schakel **Dagelijks een back-up maken** in. Kies een rustig tijdstip in de tijdzone van de site. Stel in hoeveel dagelijkse en wekelijkse back-ups u wilt bewaren.

![Schema en opslaglocatie van de back-ups](images/backup-settings.png)

## 2. Een tweede kopie bewaren

1. Laat een [back-upmap instellen](../../nl/install.md#een-back-up-van-een-site-maken) op een andere schijf. Kies bij **Back-ups kopiëren naar** de optie **Back-upmap op server**.
2. Kies **Instellingen opslaan** en **Back-up maken**. Vernieuw de pagina en controleer de tijd van de externe kopie. Controleer bij fouten de [sitestatus](problems.md).
3. Wijs de rij aan en kies **Downloaden**. Bewaar het zipbestand veilig op een ander apparaat. Dit kan ook zonder servermap.

Bewaar de wachtzin voor versleutelde externe kopieën apart. Zonder deze wachtzin kunt u die kopieën niet openen. Lokale back-ups blijven leesbaar.

## 3. Herstel oefenen

1. Noteer het tijdstip van de back-up. [Publiceer een testbericht](write-a-post.md) en kopieer het adres.
2. Kies onder **Back-ups** de eerdere back-up en **Herstellen**. Controleer site en datum. Lees de waarschuwing vóór **Back-up terugzetten**. Press maakt eerst een veiligheidskopie.
3. Wacht op de bevestiging. Log zo nodig in met het account van toen. Controleer de berichtenlijst en het bewaarde adres. Het testbericht hoort verdwenen te zijn.

Controleer vóór verzending [wijzigingen in nieuwsbriefabonnementen](../../nl/plugins/newsletter.md#een-back-up-herstellen). [Herstel op een andere server](../../nl/cli.md#herstellen).
