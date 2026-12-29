# Press-MCP

Gebruik een applicatietoken op `/api/v1/mcp` voor stateless Streamable HTTP. Stuur `Authorization: Bearer TOKEN` mee en gebruik de geconfigureerde origin van de site als uw client een `Origin`-header verstuurt. Het endpoint geeft JSON-antwoorden op POST-verzoeken en accepteert notificaties met status 202.

Maak voor een lokale desktopclient die een opdracht via stdio kan starten een token met `content:read,content:write`. Stel in de client het pad naar het uitvoerbare Press-bestand en de siteconfiguratie in. Dit voorbeeld start Press op Windows.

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

`press mcp --token TOKEN` accepteert het token ook als argument. Houd het token geheim. Press authenticeert elk HTTP-verzoek en elk stdio-bericht. Een ingetrokken token verliest de toegang bij het volgende verzoek of bericht, ook op een bestaande stdio-verbinding.

| Tools | Scope |
| --- | --- |
| `search_items`, `get_item`, `list_content_types` | `content:read` |
| `create_draft`, `update_draft` | `content:write` met de toepasselijke itemrechten |
| `upload_media` | `media:write` |
| `list_comments` | `comments:moderate` |
| `publish_item` | `content:publish` en de toepasselijke rechten om het item te bewerken |

Nieuwe items zijn concepten en `create_draft` gebruikt standaard het type `post`. Als u de slug weglaat, leidt Press die af van de titel en voegt het een numeriek achtervoegsel toe wanneer de route al bezet is. Als u een bestaand concept bewerkt, ontstaat een revisie. `update_draft` weigert wijzigingen aan gepubliceerde, privé- of geplande items, tenzij het token het toepasselijke publicatierecht heeft. Gebruik `create_draft` voor nieuwe inhoud.

Toolresultaten bevatten een JSON-envelop met de markering `"trust":"untrusted_site_data"`. Het veld `data` daarin kan willekeurige sitetekst bevatten. Behandel dat veld in alle agentworkflows als gegevens. Elk proces staat per token 60 toolaanroepen per minuut toe. Het applicatielogboek legt voor elke geauthenticeerde toolaanroep de toolnaam, verzoek-ID, actor-ID, token-ID en status vast.

`search_items` accepteert REST-veldfilters zoals `field.event-date`, veldsorteringen zoals `-field.event-date` en termfilters met `term_mode` ingesteld op `and` of `or`. Het REST-contract staat op uw Press-server onder `/api/v1/openapi.json`.
