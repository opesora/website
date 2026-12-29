# Nieuwsbrief

Zie [Nieuwsbrief](../../guide/nl/newsletter.md) voor de installatie, het aanmelden en het versturen van een eerste editie. Press bewaart de abonneelijst in de sitedatabase. Om Brevo te gebruiken, vult u een API-sleutel in en een adres dat daar is geverifieerd.

Beheerders kunnen **Nieuwsbrief** in het beheermenu gebruiken. Geef een aangepaste rol het recht `plugin.newsletter.manage` om iemand anders er gebruik van te laten maken.

## Abonnees

Press verstuurt per verzoek één bevestigingsmail en verwijdert niet-bevestigde adressen na drie dagen. Aanmelden werkt zonder JavaScript.

**Abonnee toevoegen** verstuurt dezelfde bevestigingsmail. **CSV importeren** voegt mensen toe zonder hun opnieuw om toestemming te vragen. Gebruik dit dus alleen voor mensen die al toestemming hebben gegeven. U kunt een bestand met één adres per regel gebruiken of een export met een kolom voor e-mailadressen. Mensen die zich bij uw site hebben afgemeld, blijven afgemeld. Rijen die door de andere dienst als afgemeld zijn gemarkeerd, worden overgeslagen.

Elke nieuwsbrief heeft een afmeldlink en mailapps kunnen een eigen afmeldknop tonen. Beide blijven werken terwijl de plug-in is uitgeschakeld.

Privacyverzoeken onder **Gereedschap → Privacy** omvatten ook de gegevens van een abonnee. Als u een abonnee wist of verwijdert, vergeet Press ook dat deze zich heeft afgemeld. Een latere import kan de persoon dus opnieuw toevoegen.

## Schrijven en versturen

Een editie kan maximaal tien gepubliceerde berichten bevatten. Bij het versturen worden de tekst en ontvangers vastgelegd. Concepten, berichten alleen voor leden en berichten met een wachtwoord worden weggelaten.

Press verstuurt op de achtergrond, dus u kunt de pagina sluiten. **Pauzeren** stopt na het bericht dat al onderweg is.

| Bezorging | Betekenis |
|---|---|
| Verzonden | De maildienst heeft het bericht geaccepteerd. Het kan later nog onbestelbaar blijken. |
| Wachtend | Nog niet verstuurd |
| Geweigerd | De maildienst heeft dit adres geweigerd |
| Onbekend | De verbinding of de server viel weg op het moment van versturen. Press verstuurt het bericht niet opnieuw, zodat niemand het twee keer ontvangt. |
| Uitgeschreven ondertussen | De persoon heeft zich afgemeld voordat het bericht werd verstuurd |

Als de maildienst bezet is of niet antwoordt, probeert Press het later opnieuw en toont het de reden. Press pauzeert de nieuwsbrief wanneer de aanmelding of het afzenderadres wordt geweigerd, of wanneer vijf adressen achter elkaar worden geweigerd.

## Een back-up herstellen

Een back-up bevat de lijst zoals die op die dag was. Na het herstellen:

- Mensen die zich later hebben afgemeld, zijn weer geabonneerd. Exporteer de abonnees voordat u herstelt en verwijder daarna wie zich had afgemeld.
- Een nieuwsbrief die op dat moment werd verstuurd, is gepauzeerd, omdat sommige mensen die mogelijk al hebben ontvangen.

## Beperkingen

- Press verwerkt geen onbestelbare berichten en telt niet hoe vaak een nieuwsbrief wordt geopend of een link wordt aangeklikt. Brevo kan zelf meten of berichten worden geopend.
- Veel mailservers beperken het aantal berichten per uur of dag. Vraag dit na bij uw provider voordat u naar een grote lijst verstuurt.
- Brevo wordt gebruikt via de interface voor afzonderlijke berichten, die volgens de documentatie van Brevo voor niet-promotionele e-mail bedoeld is. Vraag bij Brevo na of uw nieuwsbrief is toegestaan. Het versturen is getest met een vervangende dienst en niet met een Brevo-account. Het is niet bevestigd dat Brevo de header doorgeeft waarop de afmeldknop in mailapps berust. De link in de tekst is daar niet van afhankelijk.
- Een statische export kan geen aanmeldingen verwerken.
