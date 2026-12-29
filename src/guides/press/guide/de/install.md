# Press installieren und anmelden

Richten Sie Press zuerst auf Ihrem Computer ein. Die Website ist nur lokal erreichbar. Sie brauchen dafür weder eine separate Datenbank noch einen Webserver.

## 1. Download entpacken

Wählen Sie die passende Datei.

| Computer | Datei |
| --- | --- |
| Windows | `press-0.11.0-windows-amd64.zip` |
| Mac mit einem Apple-Chip | `press-0.11.0-darwin-arm64.tar.gz` |
| Mac mit einem Intel Chip | `press-0.11.0-darwin-amd64.tar.gz` |
| Linux | `press-0.11.0-linux-amd64.tar.gz` |
| Linux auf ARM | `press-0.11.0-linux-arm64.tar.gz` |

[Prüfen Sie den Download](../../de/install.md#herunterladen-und-prüfen) und entpacken Sie ihn in einen neuen Ordner, etwa `my-site`. Dort speichert Press auch Ihre Daten.

## 2. Press starten

Öffnen Sie ein Terminal in diesem Ordner. Unter Windows 11 klicken Sie dazu mit der rechten Maustaste auf eine freie Stelle und wählen „In Terminal öffnen“.

Windows (PowerShell)

`.\press.exe serve`

macOS und Linux

`./press serve`

Drücken Sie die Eingabetaste. Lassen Sie das Fenster geöffnet.

## 3. Konto erstellen

Kopieren Sie die vollständige Adresse hinter `Setup URL:` in den Browser. Halten Sie sie geheim. Wer sie kennt, kann die Website einrichten.

1. Füllen Sie **Anmeldename** und **E-Mail** aus.
2. Wählen Sie für **Passwort** 15 bis 128 Zeichen, zum Beispiel mehrere unzusammenhängende Wörter.
3. Geben Sie unter **Website-Titel** einen Namen ein und wählen Sie **Administrator erstellen**.

![Einrichtung mit Anmeldenamen, E-Mail, Passwort und Website-Titel](images/setup.png)

## 4. Vorlage wählen

Mit **Leer** starten Sie ohne Inhalte. **Autorenblog** und **Unternehmen** enthalten Beispieltexte und Bilder. Diese Wahl haben Sie nur auf einer leeren Website. Klicken Sie auf **Weiter**. Bei einer Vorlage gelangen Sie über **Übersicht** zur Verwaltung.

Weiter zu [Ihrer ersten Website](first-site.md).

![Leere Website, Autorenblog und Unternehmen zur Auswahl](images/choose-a-starter.png)

## Press beenden und erneut anmelden

Drücken Sie im Terminal Strg+C. Zum Neustart führen Sie denselben Befehl im selben Ordner aus. Ein anderer Ordner ergibt eine andere Website. Öffnen Sie `http://127.0.0.1:8080/admin/`.

## Probleme beim Start

Prüfen Sie, ob Press noch läuft. Für einen neuen Einrichtungslink öffnen Sie im selben Ordner ein zweites Terminal und führen `.\press.exe setup-link --rotate` bzw. `./press setup-link --rotate` aus. Bei `listen tcp` ist der Port möglicherweise belegt. Ergänzen Sie hinter `serve` die Option `--addr 127.0.0.1:8090` und ersetzen Sie in den Adressen 8080 durch 8090.
