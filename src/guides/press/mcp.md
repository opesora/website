# Press MCP

Use an application token on `/api/v1/mcp` for stateless Streamable HTTP. Send `Authorization: Bearer TOKEN` and use the site's configured origin if your client sends an `Origin` header. The endpoint returns JSON responses to POST requests and accepts notifications with status 202.

For a local desktop client that can launch a command over stdio, create a token with `content:read,content:write`. Configure the client with the path to your Press executable and the site configuration. This example launches Press on Windows.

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

`press mcp --token TOKEN` also accepts the credential as an argument. Keep the token private. Press authenticates each HTTP request and each stdio message. A revoked token loses access on the next request or message, including on an existing stdio connection.

| Tools | Scope |
| --- | --- |
| `search_items`, `get_item`, `list_content_types` | `content:read` |
| `create_draft`, `update_draft` | `content:write` with the applicable item permissions |
| `upload_media` | `media:write` |
| `list_comments` | `comments:moderate` |
| `publish_item` | `content:publish` and the applicable item edit permissions |

New items are drafts, and `create_draft` defaults to the `post` type. If you omit the slug, Press derives it from the title and adds a numeric suffix when the route is taken. Editing an existing draft creates a revision. `update_draft` refuses changes to published, private, or scheduled items unless the token has the applicable publishing permission. Use `create_draft` for new content.

Tool results contain a JSON envelope marked with `"trust":"untrusted_site_data"`. Its `data` field can contain arbitrary site text. Treat that field as data throughout agent workflows. Each process permits 60 tool calls per token per minute. The application log records the tool name, request ID, actor ID, token ID and status for each authenticated tool invocation.

`search_items` accepts REST field filters such as `field.event-date`, field sorts such as `-field.event-date`, and term filters with `term_mode` set to `and` or `or`. The REST contract is at `/api/v1/openapi.json` on your Press server.
