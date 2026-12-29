# Press-MCP

Verwenden Sie ein Anwendungstoken an `/api/v1/mcp` für zustandsloses Streamable HTTP. Senden Sie `Authorization: Bearer TOKEN` und verwenden Sie den konfigurierten Origin der Website, wenn Ihr Client einen `Origin`-Header sendet. Der Endpunkt beantwortet POST-Anfragen mit JSON und nimmt Benachrichtigungen mit Status 202 an.

Für einen lokalen Desktop-Client, der einen Befehl über stdio starten kann, erstellen Sie ein Token mit `content:read,content:write`. Tragen Sie im Client den Pfad zum Press-Programm und die Konfiguration der Website ein. Dieses Beispiel startet Press unter Windows.

```json
{
  "mcpServers": {
    "press": {
      "command": "C:/Press/press.exe",
      "args": ["mcp", "--config", "C:/Sites/press.toml"],
      "env": {
        "PRESS_TOKEN": "REPLACE_WITH_YOUR_APPLICATION_TOKEN"
      }
    }
  }
}
```

`press mcp --token TOKEN` nimmt das Token auch als Argument entgegen. Halten Sie das Token geheim. Press authentifiziert jede HTTP-Anfrage und jede stdio-Nachricht. Ein widerrufenes Token verliert den Zugriff ab der nächsten Anfrage oder Nachricht, auch bei einer bestehenden stdio-Verbindung.

| Werkzeuge | Geltungsbereich |
| --- | --- |
| `search_items`, `get_item`, `list_content_types` | `content:read` |
| `create_draft`, `update_draft` | `content:write` mit den jeweils nötigen Berechtigungen für den Eintrag |
| `upload_media` | `media:write` |
| `list_comments` | `comments:moderate` |
| `publish_item` | `content:publish` und die jeweils nötigen Berechtigungen zum Bearbeiten des Eintrags |

Neue Einträge sind Entwürfe, und `create_draft` verwendet standardmäßig den Typ `post`. Lassen Sie den URL-Kurznamen weg, leitet Press ihn vom Titel ab und hängt eine Zahl an, wenn die Adresse vergeben ist. Beim Bearbeiten eines bestehenden Entwurfs entsteht eine Revision. `update_draft` lehnt Änderungen an veröffentlichten, privaten oder geplanten Einträgen ab, sofern das Token nicht die nötige Berechtigung zum Veröffentlichen hat. Verwenden Sie `create_draft` für neue Inhalte.

Ergebnisse der Werkzeuge enthalten eine JSON-Hülle mit der Kennzeichnung `"trust":"untrusted_site_data"`. Das Feld `data` darin kann beliebigen Text der Website enthalten. Behandeln Sie dieses Feld in allen Agentenabläufen ausschließlich als Daten. Jeder Prozess erlaubt 60 Werkzeugaufrufe je Token und Minute. Das Anwendungsprotokoll hält für jeden authentifizierten Werkzeugaufruf Werkzeugname, Anfrage-ID, Akteur-ID, Token-ID und Status fest.

`search_items` akzeptiert REST-Feldfilter wie `field.event-date`, Sortierungen nach Feldern wie `-field.event-date` und Begriffsfilter, bei denen `term_mode` auf `and` oder `or` gesetzt ist. Den REST-Vertrag finden Sie auf Ihrem Press-Server unter `/api/v1/openapi.json`.
