# Website veröffentlichen

Testen Sie die Website unter Ihrer eigenen HTTPS-Adresse, bevor Sie den Link weitergeben.

## 1. Private Kopie vorbereiten

1. Legen Sie die Adresse fest, etwa `https://www.example.com`. Klären Sie, wer DNS-Einstellungen ändern und zurücksetzen kann. Notieren Sie die Adresse eines [veröffentlichten Beitrags](write-a-post.md).
2. Unterbrechen Sie die Arbeit an der Website und [erstellen Sie eine Sicherung](backups.md). Bewahren Sie die ZIP-Datei auf einem anderen Gerät auf.
3. Geben Sie dem Hostinganbieter die [Serveranleitung](../../de/install.md#als-linux-dienst-ausführen). Lassen Sie Press vor dem Kopieren des Datenordners anhalten. Die private Kopie benötigt dieselbe Datenbanktechnik, Medien, Designs, `backups/managed` und den sicher übertragenen ursprünglichen Einrichtungsschlüssel. Behalten Sie das Original.

## 2. Domain verbinden

Sichern Sie den alten DNS-Eintrag. Ändern Sie nach Rücksprache mit dem Anbieter nur den Eintrag der Website. Lassen Sie die E-Mail-Einträge unverändert.

Der Anbieter richtet ein automatisch erneuertes Zertifikat und die Weiterleitung von HTTP auf HTTPS ein. Bei einem Reverse Proxy enthält `PRESS_BASE_URL` die öffentliche Adresse. Beschränken Sie `PRESS_TRUSTED_PROXIES` auf das Netz des Proxys und halten Sie den Press-Port privat.

Erscheint eine Zertifikatswarnung, eine falsche Website oder die Aufforderung zur Ersteinrichtung, geben Sie kein Passwort ein. Lassen Sie Domain, Zertifikat und Datenordner prüfen.

## 3. Testnachricht senden

1. Melden Sie sich über `/admin/` an. Laden Sie unter **Werkzeuge** → **Sicherungen** die Sicherung von vor dem Umzug über **Herunterladen** herunter. Fehlt sie, prüfen Sie die Kopie mit dem Anbieter.
2. Öffnen Sie **Einstellungen** → **E-Mail-Versand**. Übernehmen Sie **SMTP-Host**, **Port** und **TLS** vom Anbieter. Tragen Sie unter **Absenderadresse** eine zugelassene Adresse und bei Bedarf den SMTP-Benutzernamen ein. Lassen Sie das [Passwort sicher hinterlegen](../../de/install.md#e-mail-und-leser). Wählen Sie **E-Mail-Einstellungen speichern**.
3. Geben Sie unter **Testempfänger** Ihre Adresse ein und wählen Sie **Testnachricht senden**. Prüfen Sie unter **Werkzeuge** → **Postausgang** mit **Postausgang aktualisieren** den Versand und anschließend Ihren Posteingang. [Hilfe bei Zustellproblemen](problems.md#e-mail-kommt-nicht-an).

## 4. Website vor der Freigabe prüfen

Erstellen Sie unter **Werkzeuge** → **Sicherungen** eine neue Sicherung und laden Sie sie herunter. Öffnen Sie **Werkzeuge** → **Website-Zustand** → **Erneut prüfen**. Prüfen Sie die Adresse, HTTPS, Mailversand und letzte Sicherung.

Rufen Sie die Startseite in einem privaten Fenster über HTTP auf. Prüfen Sie die Weiterleitung auf HTTPS und den Beitrag auch auf dem Smartphone. Unter `/admin/` muss eine Anmeldung nötig sein. Klären Sie Warnungen vor der Freigabe. Falls nötig, stellen Sie gemeinsam den alten DNS-Eintrag wieder her. Berücksichtigen Sie neue Nachrichten und Änderungen auf beiden Kopien.

![Prüfergebnisse für HTTPS, Mailversand und Sicherung](images/launch-health.png)
