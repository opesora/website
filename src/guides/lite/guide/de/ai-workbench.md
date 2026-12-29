# Den KI-Assistenten ausprobieren

Der KI-Assistent ist ein Experiment. Sie schreiben in eigenen Worten, was Sie brauchen, zum Beispiel ein Angebot, und ein Assistent bereitet einen Vorschlag vor. Sie prüfen ihn und entscheiden. Der Assistent kann von sich aus nichts speichern.

*Er funktioniert nur im Beispielunternehmen.* In einem Unternehmen, das Sie selbst anlegen, steht dort *Für echte Unternehmensdaten ist KI erst nach bestandenen Zugriffs- und Auditprüfungen verfügbar.* Das gilt auch, wenn das Unternehmen Beispieldaten hat. Die App hat dafür keinen Schalter.

Der Assistent ist aus, bis Sie ihn verbinden. Alles andere in der App funktioniert auch ohne ihn.

## Was Sie brauchen

Sie brauchen eines davon:

| **Verbindungsart** | Was das bedeutet |
| --- | --- |
| Ollama | Ein Programm, das ein KI-Modell auf Ihrem eigenen Computer ausführt. Die App spricht nur mit Ihrem Computer. Das Programm und ein Modell müssen Sie selbst installieren. |
| **Verbundener Assistent** | Ein Assistenzprogramm, das Sie schon verwenden und das MCP unterstützt. Das ist ein Weg, Programme zu verbinden. |
| OpenAI, Anthropic Claude oder Google Gemini | Ein Dienst im Internet. Sie brauchen einen eigenen Schlüssel vom Anbieter, und der Anbieter verlangt dafür Geld. |

Bei einem Internetdienst verlassen Ihre Nachricht und die Daten des gewählten Dokuments Ihren Computer. Dasselbe kann bei einem verbundenen Assistenten passieren. Die App sendet Kundennamen, Notizen, Dateien und Bankdaten nicht von sich aus. Sie sendet aber alles, was Sie tippen. Schreiben Sie deshalb keine echten Namen.

## Einen Vorschlag bekommen

1. Öffnen Sie das [Beispielunternehmen](example-business.md) und dann **Einstellungen → KI-Assistent**.
2. Wählen Sie die **Verbindungsart**. Bei einem Internetdienst geben Sie den Schlüssel ein und klicken auf **Schlüssel speichern**.
3. Wählen Sie unter **Ursprungsbeleg** den Eintrag `RO-1042`. Der Assistent darf die Positionen dieses Dokuments lesen.
4. Lassen Sie das Häkchen bei **Vorschläge für Angebotsentwürfe zulassen** stehen.
5. Lesen Sie, welche Daten der Assistent bekommt. Wenn die App danach fragt, setzen Sie das Häkchen bei **Ich stimme dieser Datenweitergabe für diese Sitzung zu.**
6. Klicken Sie auf **Testen und verbinden**.
7. Schreiben Sie Ihre Anfrage unter **Nachricht**, zum Beispiel `Propose a new quote for two parts and one hour from this order.` Klicken Sie auf **Senden**.
8. Prüfen Sie den Vorschlag unter **Vorschlag prüfen**. Wenn Sie eine Menge ändern, klicken Sie auf **Neu berechnen**.
9. Klicken Sie auf **Angebotsentwurf speichern** oder **Verwerfen**.

![Der KI-Assistent im Beispielunternehmen mit Verbindungsart, Ursprungsbeleg und Berechtigungen](images/ai-workbench.png)

Ein gespeicherter Vorschlag ist ein gewöhnlicher Angebotsentwurf. Er ändert keinen Bestand und bucht nichts.

Schreiben Sie alles in eine einzige Nachricht. Der Assistent merkt sich nicht, was Sie vorher geschrieben haben.

Bei **Verbundener Assistent** klicken Sie statt Schritt 6 auf **Assistent koppeln** und dann auf **Konfiguration kopieren**. Fügen Sie den Text in die Einstellungen Ihres Assistenzprogramms ein und schreiben Sie Ihre Anfrage dort. Der Text enthält einen geheimen Schlüssel. Zeigen Sie ihn deshalb niemandem.

## Die Verbindung beenden

Klicken Sie auf **Verbindung trennen**. Die Verbindung endet auch, wenn Sie die Seite verlassen, und nach zehn Minuten. Was schon gesendet wurde, lässt sich nicht zurückholen.

Um den Schlüssel eines Anbieters zu löschen, klicken Sie auf **Schlüssel entfernen**.

## Wenn etwas nicht klappt

| Sie sehen | Was Sie tun können |
| --- | --- |
| *Ollama ist an diesem Loopback-Port nicht verfügbar.* | Das Programm läuft nicht, oder es verwendet eine andere Nummer. Starten Sie es und prüfen Sie **Loopback-Port**. Die App schlägt `11435` vor, Ollama verwendet aber normalerweise `11434`. |
| **KI aus** und keine Felder zum Ausfüllen | Sie sind in einem eigenen Unternehmen. Öffnen Sie das Beispielunternehmen. |
| Das Beispielunternehmen erlaubt es nicht mehr | Jemand hat dort auf **Auf Echtbetrieb umstellen** geklickt. Das lässt sich nicht rückgängig machen. |
