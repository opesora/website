# De AI-werkbank uitproberen

De AI-werkbank is een experiment. U schrijft in uw eigen woorden wat u nodig hebt, bijvoorbeeld een offerte, en een assistent bereidt een voorstel voor. U controleert het en beslist. De assistent kan zelf niets opslaan.

*De werkbank werkt alleen in het voorbeeldbedrijf.* In een bedrijf dat u zelf aanmaakt, staat er *AI is niet beschikbaar voor echte bedrijfsgegevens totdat de toegangs- en auditcontroles zijn geslaagd.* Dat geldt ook als het bedrijf voorbeeldgegevens heeft. De app heeft er geen schakelaar voor.

De werkbank staat uit totdat u verbinding maakt. Al het andere in de app werkt ook zonder.

## Wat u nodig hebt

U hebt een van deze mogelijkheden nodig:

| **Route** | Wat dat betekent |
| --- | --- |
| Ollama | Een programma dat een AI-model op uw eigen computer uitvoert. De app praat alleen met uw computer. U moet het programma en een model zelf installeren. |
| **Verbonden assistent** | Een assistentprogramma dat u al gebruikt en dat MCP ondersteunt. MCP is een manier om programma’s met elkaar te verbinden. |
| OpenAI, Anthropic Claude of Google Gemini | Een dienst op het internet. U hebt een eigen sleutel van de aanbieder nodig, en de aanbieder rekent er kosten voor. |

Bij een internetdienst verlaten uw bericht en de gegevens van het gekozen document uw computer. Bij een verbonden assistent kan dat ook gebeuren. De app stuurt uit zichzelf geen klantnamen, notities, bestanden of bankgegevens mee. Maar alles wat u typt, wordt wel verstuurd. Typ dus geen echte namen.

## Een voorstel krijgen

1. Open het [voorbeeldbedrijf](example-business.md) en daarna **Instellingen → AI-werkbank**.
2. Kies de **Route**. Vul bij een internetdienst de sleutel in en klik op **Sleutel opslaan**.
3. Kies `RO-1042` bij **Brondocument**. De assistent mag de regels van dit document lezen.
4. Laat het vinkje bij **Voorstellen voor conceptoffertes toestaan** staan.
5. Lees welke gegevens de assistent krijgt. Vraagt de app erom, vink dan **Ik sta toe dat deze gegevens in deze sessie worden gedeeld.** aan.
6. Klik op **Testen en verbinden**.
7. Schrijf uw vraag bij **Bericht**, bijvoorbeeld `Propose a new quote for two parts and one hour from this order.` Klik op **Verzenden**.
8. Controleer het voorstel onder **Voorstel controleren**. Wijzigt u een aantal, klik dan op **Herberekenen**.
9. Klik op **Conceptofferte opslaan** of **Weggooien**.

![De AI-werkbank in het voorbeeldbedrijf met de route, het brondocument en de rechten](images/ai-workbench.png)

Een opgeslagen voorstel is een gewone conceptofferte. Het verandert niets aan de voorraad en boekt niets.

Zet alles in één bericht. De assistent onthoudt niet wat u eerder hebt geschreven.

Bij **Verbonden assistent** klikt u in plaats van stap 6 op **Assistent koppelen** en daarna op **Configuratie kopiëren**. Plak de tekst in de instellingen van uw assistentprogramma en schrijf uw vraag daar. De tekst bevat een geheime sleutel, dus laat die aan niemand zien.

## De verbinding verbreken

Klik op **Verbinding verbreken**. De verbinding stopt ook als u de pagina verlaat, en na tien minuten. Wat al is verstuurd, kunt u niet terughalen.

Klik op **Sleutel verwijderen** om een sleutel van een aanbieder te verwijderen.

## Als er iets misgaat

| U ziet | Wat u kunt doen |
| --- | --- |
| *Ollama is niet bereikbaar op deze lokale poort.* | Het programma draait niet of gebruikt een ander nummer. Start het en controleer **Lokale poort**. De app stelt `11435` voor, maar Ollama gebruikt normaal `11434`. |
| **AI uit** en geen velden om in te vullen | U bent in een eigen bedrijf. Open het voorbeeldbedrijf. |
| Het voorbeeldbedrijf staat het niet meer toe | Iemand heeft daar op **Voor een echt bedrijf gebruiken** geklikt. Dat kunt u niet ongedaan maken. |
