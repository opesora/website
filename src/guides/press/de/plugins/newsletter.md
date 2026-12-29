# Newsletter

Installation, Anmeldung und Versand einer ersten Ausgabe beschreibt [Newsletter](../../guide/de/newsletter.md). Press speichert die Abonnentenliste in der Datenbank der Website. Für Brevo benötigen Sie einen API-Schlüssel und eine dort bestätigte Adresse.

Administratoren erreichen den Newsletter in der Verwaltung über den Menüpunkt **Newsletter**. Soll jemand anderes ihn nutzen, geben Sie einer eigenen Rolle die Berechtigung `plugin.newsletter.manage`.

## Abonnenten

Press sendet je Anfrage eine Bestätigungsmail und löscht unbestätigte Adressen nach drei Tagen. Die Anmeldung funktioniert ohne JavaScript.

**Abonnenten hinzufügen** sendet dieselbe Bestätigungsmail. **CSV importieren** nimmt Personen ohne erneute Nachfrage auf. Verwenden Sie es daher nur für Personen, die bereits zugestimmt haben. Möglich ist eine Adresse je Zeile oder ein Export mit einer E-Mail-Spalte. Wer sich auf Ihrer Website abgemeldet hat, bleibt abgemeldet. Zeilen, die der andere Dienst als abgemeldet kennzeichnet, werden ausgelassen.

Jeder Newsletter enthält einen Abmeldelink, und Mail-Apps können eine eigene Schaltfläche zum Abmelden zeigen. Beides funktioniert auch, wenn das Plugin ausgeschaltet ist.

Datenschutzanfragen unter **Werkzeuge → Datenschutz** umfassen auch die Daten eines Abonnenten. Wird ein Abonnent gelöscht, auch im Rahmen einer Löschanfrage, geht die Information über seine Abmeldung verloren. Ein späterer Import kann ihn dann wieder aufnehmen.

## Schreiben und senden

Eine Ausgabe kann bis zu zehn veröffentlichte Beiträge enthalten. Mit dem Senden stehen Text und Empfänger fest. Entwürfe, auf Mitglieder beschränkte und passwortgeschützte Beiträge werden ausgelassen.

Press sendet im Hintergrund. Sie können die Seite also schließen. **Pausieren** hält den Versand nach der Nachricht an, die gerade unterwegs ist.

| Zustellung | Bedeutung |
|---|---|
| Gesendet | Der Maildienst hat die Nachricht angenommen. Sie kann später noch als unzustellbar zurückkommen. |
| Wartend | Noch nicht gesendet |
| Abgelehnt | Der Maildienst hat diese Adresse abgelehnt |
| Unbekannt | Die Verbindung oder der Server ist im Moment des Sendens ausgefallen. Press sendet die Nachricht nicht erneut, damit niemand sie doppelt erhält. |
| Inzwischen abgemeldet | Die Person hat sich abgemeldet, bevor ihre Nachricht gesendet wurde |

Ist der Maildienst ausgelastet oder antwortet er nicht, versucht Press es später erneut und zeigt den Grund an. Press pausiert den Newsletter, wenn die Anmeldung oder die Absenderadresse abgelehnt wird oder wenn fünf Adressen in Folge abgelehnt werden.

## Eine Sicherung wiederherstellen

Eine Sicherung enthält die Liste mit dem Stand des jeweiligen Tages. Nach einer Wiederherstellung gilt:

- Wer sich später abgemeldet hat, ist wieder angemeldet. Exportieren Sie vor der Wiederherstellung die Abonnenten und löschen Sie danach diejenigen, die sich abgemeldet hatten.
- Ein Newsletter, der gerade gesendet wurde, ist pausiert, weil einige Personen ihn möglicherweise schon haben.

## Grenzen

- Press verarbeitet keine unzustellbaren Nachrichten und zählt weder Öffnungen noch Klicks. Brevo kann ein eigenes Öffnungstracking hinzufügen.
- Viele Mailserver begrenzen die Zahl der Nachrichten je Stunde oder Tag. Fragen Sie Ihren Anbieter, bevor Sie an eine große Liste senden.
- Press nutzt die Brevo-Schnittstelle für Einzelnachrichten, die laut Brevo-Dokumentation für nicht werbliche E-Mails gedacht ist. Klären Sie mit Brevo, ob Ihr Newsletter erlaubt ist. Der Versand wurde mit einem Ersatzdienst getestet, nicht mit einem Brevo-Konto. Es ist nicht bestätigt, dass Brevo den Header weitergibt, auf dem die Schaltfläche zum Abmelden in Mail-Apps beruht. Der Link im Text ist davon unabhängig.
- Ein statischer Export kann keine Anmeldungen verarbeiten.
