# WordPress-Import

Für einen ersten Umzug folgen Sie [Von WordPress umziehen](../guide/de/wordpress.md). Dort finden Sie auch eine Liste vertrauter Aufgaben mit ihren Namen in Press.

Wählen Sie unter **Werkzeuge → Importieren** einen WordPress-XML-Export und dann **Testlauf starten**. Über den Browser sind bis zu 64 MiB möglich. Der Bericht zeigt die Anzahl der Inhalte in der Quelle, den SHA-256-Wert und eine begrenzte Zahl von Beispielen für Befunde und mögliche Weiterleitungen. Der vollständige Bericht steht als JSON Lines bereit. Der Testlauf schreibt keine Inhalte und nimmt keinen Kontakt zur ursprünglichen Website auf.

Beim Ausführen gehen die geprüfte Datei und ihre Prüfsumme an eine Aufgabe. Lassen Sie den Hostnamen für Medien leer, um ohne externe Downloads zu importieren. Ein zugelassener Hostname erlaubt HTTPS-Downloads nur von diesem Host. Press verbindet sich dabei nur mit öffentlichen Adressen, mit einem Zeitlimit von 15 Sekunden und höchstens 8 MiB je Datei. Weiterleitungen werden abgelehnt. Eine fehlgeschlagene Aufgabe können Sie im Statusbereich erneut starten. Die Prüfung vergleicht die Inhalte mit der gewählten WXR-Datei und nennt die Anzahl der Einträge, normalisierte Prüfsummen der Texte und Beispiele für Abweichungen.

Die CLI unterstützt große lokale Exporte und lokale Uploads. Ein lokales Verzeichnis oder ZIP und ein zugelassener externer Host schließen sich gegenseitig aus.

```sh
press import wordpress garden.xml --dry-run --json
press import wordpress garden.xml --review SHA256 --uploads uploads.zip --json
press import wordpress garden.xml --review SHA256 --approve-host garden.example.test --json
press import verify garden.xml --json
```

Der Worker speichert Inhalte in Paketen von bis zu 32 Datensätzen. Würde die dekodierte Eingabe eines Pakets mit dem nächsten Datensatz 8 MiB überschreiten, speichert er das Paket vorher. Ein einzelner Datensatz darf innerhalb des Datensatzlimits des Lesers größer sein als dieser Zielwert. Die dauerhafte Zuordnung verwendet als Schlüssel die normalisierte Quellwebsite und die Beitrags-ID. Ein fehlerhafter Eintrag kann gemeldet und übersprungen werden, während die folgenden weiterlaufen. Ein zweiter Durchgang verknüpft untergeordnete Einträge, deren übergeordnete Einträge erst später in der Datei stehen.

Der Worker nutzt die Kerndienste für Autoren und Rollen aus der Quelle, registrierte Kommentarverläufe und Moderationsstatus, Menüs, lokale Medien, native Begriffe und Zuordnungen zu eigenen Taxonomien. Bestehende Konten mit gleichem Anmeldenamen oder gleicher E-Mail-Adresse bleiben unverändert. Autoren mit gemeinsam genutzter oder ungültiger E-Mail-Adresse erhalten eine reservierte, ungültige Zieladresse. Importierte Konten mit gültiger, eindeutiger E-Mail-Adresse können sich mit unterstützten phpass- oder WordPress-bcrypt-Hashes anmelden. Bei der ersten Anmeldung wird das Passwort in derselben Transaktion neu gehasht. Für andere Konten muss das Passwort zurückgesetzt werden, sofern eine nutzbare E-Mail-Adresse vorhanden ist. Für Diskussionen von Gästen und registrierten Benutzern gelten dieselben Prüfungen von Inhalt und übergeordnetem Kommentar in Press.

Einfaches klassisches Markup und gleichwertige Gutenberg-Fragmente werden zu nativen Blöcken. Übrige Fragmente landen in Blöcken vom Typ „Eigenes HTML“, akzeptierte Einbettungsadressen verwenden den Block „Einbetten“. Der Worker ordnet Beitragsbilder und unterstützte Bilder im Text lokalen Medien zu und schreibt erkannte interne Inhaltslinks um. Er zeichnet Zuordnungen alter Adressen und abgelehnte Kandidaten auf. Im Betrieb liefert die Website eine 301 für eine alleinstehende WordPress-Beitrags-ID oder einen geeigneten alten Pfad, wenn das native Routing keinen Treffer findet. Nicht behebbare XML-Syntaxfehler, übergroße XML-Token und zu tiefe Verschachtelung brechen den Lauf ab. Positionsangaben des Parsers beziehen sich auf den dekodierten UTF‑8-Datenstrom.
