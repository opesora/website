# Häufige Probleme

Wählen Sie das Problem, das Sie gerade sehen.

## Passwort vergessen

Öffnen Sie `/account/sign-in` → **Passphrase vergessen?**. Geben Sie die E-Mail-Adresse Ihres Kontos ein und wählen Sie **Link zum Zurücksetzen senden**. Öffnen Sie den Link im Posteingang. Geben Sie eine neue Passphrase ein und wählen Sie **Neue Passphrase speichern**. Melden Sie sich unter `/admin/` erneut an. Fehlt die Nachricht, bitten Sie einen anderen Administrator, den Versand zu prüfen.

## Authenticator verloren

Melden Sie sich mit dem Passwort und einem unbenutzten Wiederherstellungscode an. Streichen Sie den Code von Ihrer Liste. Fehlen auch die Codes, bitten Sie den Eigentümer um [Zurücksetzung](../../de/accounts.md#profil-und-zwei-faktor-anmeldung). Dadurch werden andere Sitzungen beendet. [Richten Sie die App neu ein](people.md#3-zwei-faktor-anmeldung-einrichten).

## Website prüfen

Öffnen Sie **Werkzeuge** → **Website-Zustand**. Wählen Sie **Erneut prüfen**. Lesen Sie die Warnungen und prüfen Sie nach jeder Änderung erneut.

![Ergebnisse der Website-Prüfung](images/health.png)

## E-Mail kommt nicht an

Prüfen Sie unter **Einstellungen** → **E-Mail-Versand** den SMTP-Server, Port, TLS, Absender und Benutzernamen. Lassen Sie das [Passwort sicher einrichten](../../de/install.md#e-mail-und-leser). Speichern Sie die Einstellungen und senden Sie eine Testnachricht an sich selbst. Wählen Sie **Werkzeuge** → **Postausgang** → **Postausgang aktualisieren**. Eine Versandbestätigung bedeutet, dass der Maildienst die Nachricht angenommen hat. Prüfen Sie Adresse und Spamordner. Halten Sie Links zum Zurücksetzen geheim.

## Upload fehlgeschlagen

Prüfen Sie unter **Medien** die maximale Dateigröße. Öffnen Sie die Datei lokal. Leere Dateien werden abgelehnt. Verkleinern Sie zu große Dateien und versuchen Sie es über **Dateien auswählen** erneut.

## Probleme nach der Aktivierung

[Stellen Sie das vorherige Design wieder her](themes.md#1-anderes-design-ausprobieren) oder wählen Sie unter **Plugins** beim zuletzt aktivierten Plugin **Deaktivieren**. Prüfen Sie die Seite in einem privaten Fenster. Notieren Sie Name, Adresse und Zeitpunkt für den Betreiber. Bei eingefügtem Code hilft der [abgesicherte Modus](../../de/install.md#abgesicherter-modus). [Glossar](glossary.md).
