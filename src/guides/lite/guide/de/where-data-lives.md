# Wo Ihre Daten gespeichert sind

Alles liegt auf Ihrem eigenen Computer, in einem Ordner Ihres Benutzerkontos. Die App kopiert ihn nicht ins Internet.

## Den Ordner finden

Unter Windows:

1. Drücken Sie gleichzeitig die Windows-Taste und `R`.
2. Geben Sie diese Zeile ein und drücken Sie `Eingabe`:

```text
%LOCALAPPDATA%\com.opesora.desktop-lite.trial
```

Unter Linux öffnen Sie Ihren persönlichen Ordner, blenden die versteckten Dateien ein und öffnen diesen Ordner:

```text
.local/share/com.opesora.desktop-lite.trial
```

Sehen Sie sich den Ordner an, aber ändern, verschieben oder löschen Sie dort nichts. Eine Kopie dieses Ordners ist keine gute Sicherung. Verwenden Sie stattdessen [eine Sicherungsdatei](backup-restore.md).

## Wissen, was darin liegt

| Was | Mit Passwort oder Schlüssel geschützt? |
| --- | --- |
| Ihre Unternehmen, je eine Datei, mit angehängten Dateien und PDFs | Nein |
| Die automatischen Wiederherstellungspunkte | Ja, mit Ihrem Benutzerkonto |
| Eine Liste der Probleme der App: Uhrzeit, Version und Fehlercode, keine Namen oder Beträge | Nein |

Eine Sicherungsdatei, die Sie selbst speichern, ist mit Ihrer Passphrase geschützt. Sie liegt dort, wo Sie sie gespeichert haben, nicht in diesem Ordner.

## Ihren Computer schützen

Die Arbeitsdateien sind nicht verschlüsselt. Wer Ihr Benutzerkonto verwenden kann, kann sie lesen. Deshalb:

- Verwenden Sie ein Passwort für Ihren Computer und sperren Sie den Bildschirm, wenn Sie weggehen.
- Teilen Sie Ihr Benutzerkonto nicht mit anderen.
- Fragen Sie die Person, die Ihren Computer betreut, ob die Festplatte verschlüsselt ist.

Legen Sie den Ordner nicht auf ein Netzlaufwerk oder in einen synchronisierten Ordner wie OneDrive. Das kann die Dateien beschädigen.

## Ihre Unternehmen ansehen

Klicken Sie oben links auf den Namen Ihres Unternehmens. Die Seite **Lokale Unternehmen** öffnet sich.

![Links die Liste der Unternehmen, rechts Sicherung und Wiederherstellung](images/businesses.png)

Jedes Unternehmen steht für sich und hat eigene Kunden, Dokumente und Bücher. Klicken Sie auf **Öffnen**, um zu einem anderen zu wechseln.

## Ein Unternehmen löschen

Sie können jedes Unternehmen löschen, auch das geöffnete. Die App entfernt seine Bücher, Entwürfe, gespeicherten Originale, Wiederherstellungspunkte und gespeicherten Assistentenschlüssel von diesem Computer. *Das lässt sich nicht rückgängig machen.*

1. Klicken Sie neben dem Unternehmen auf **Unternehmen löschen**.
2. Klicken Sie zuerst auf **Alles als Dateien speichern** und auf **Unternehmen sichern**. Öffnen Sie das Unternehmen dafür, falls es nicht geöffnet ist. Lesen Sie [Ihre Daten mitnehmen](backup-restore.md#ihre-daten-mitnehmen).
3. Wenn die App meldet, dass die Bücher noch in der Aufbewahrungsfrist liegen, geben Sie einen Grund ein. Die Aufbewahrungsfrist ist die Zahl der Jahre, für die ein Unternehmen seine Bücher aufheben muss. Das Löschen beendet diese Pflicht nicht.
4. Geben Sie den Namen des Unternehmens ein und klicken Sie auf die Schaltfläche ganz unten.

**Gelöschte Unternehmen** zeigt später den Namen, das Datum und Ihren Grund. Dateien und Sicherungen, die Sie an einem anderen Ort gespeichert haben, bleiben. Wenn Sie Ihr letztes Unternehmen löschen, erscheint wieder der Startbildschirm, und Sie können mit einem leeren neu beginnen.

## Wenn Sie die App entfernen

Ihre Daten bleiben im Ordner. Wenn Sie die App im selben Benutzerkonto wieder installieren, sind Ihre Unternehmen wieder da.
