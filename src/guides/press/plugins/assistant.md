# Writing assistant

The writing assistant ships with Press and is not installed by default. It improves text in the editor and suggests titles, excerpts and meta descriptions. It works with Claude, OpenAI, or a model that runs on your own computer or server with Ollama.

1. Open **Plugins**. Under **Included with Press**, select **Install** beside Writing assistant.
2. Review the access it requests, approve it and select **Install and activate**.
3. Choose a service, fill in its settings and save.

| Service | What you need |
|---|---|
| Claude | An API key from the Claude Console. The model is set to `claude-opus-5-6`. You can enter another Claude model name. |
| OpenAI | An API key from the OpenAI platform and the exact name of a model in your account. |
| Ollama | Ollama running, and the name of an installed model as shown by `ollama list`. |

Claude and OpenAI charge the account that owns the key. A Claude or ChatGPT subscription does not include API use unless its provider says so. Claude Opus 5.6 is not available to organizations with a zero data retention agreement, because it needs 30-day retention. Choose another model in that case.

## Use it in the editor

- **Text.** Select a block, several text blocks or part of a paragraph, then select the sparkle button in the block tools. Choose an action such as **Improve writing** or describe what you want. You can edit the suggestion before you replace the text or insert it below.
- **Title, excerpt and meta description.** Open the **Document** tab and choose a suggestion under **Writing assistant**.
- **New text.** Select an empty paragraph, open the assistant and say what to write.

Nothing changes in your draft until you choose a suggestion, and **Undo** reverts a change to the text. Check names, numbers and facts, because a model can get them wrong. Small local models make more mistakes than large ones.

## What is sent

When an author chooses an action, Press sends the selected text, the title, the author's instruction and the site's writing style to the chosen service. Suggestions for the title, excerpt and meta description send the text of the whole item. The dialog names the service before anything is sent. Press sends nothing in the background and keeps no copy of requests or replies.

Only users who can edit content can use the assistant. The provider's own terms decide how long it keeps the text. Mention the service in your internal rules if authors work with confidential text.

## API keys

Press encrypts a saved key with the site's setup key and never shows it again, also not in the API. A backup contains the encrypted key. If you restore it on a server with a different setup key, enter the API key again. Removing the plugin deletes the key.

## Connect Ollama

A single site can reach Ollama at its standard address, `http://127.0.0.1:11434`, without further setup. For another address, list it in `press.toml` and restart Press.

```toml
local_services = ["http://127.0.0.1:11435", "http://192.0.2.10:11434"]
```

You can also set `PRESS_LOCAL_SERVICES` to a comma-separated list. The list replaces the standard address. On a [network of sites](../multisite.md), no local address is allowed until the operator lists it, because site owners share the server. An empty list turns local services off.

The first request after a pause can be slow while Ollama loads the model. Press waits up to 100 seconds.

## Limits

One request handles about 26 KB of text. For longer items, suggestions use the beginning of the text, and the dialog says so. The assistant does not read images, so it cannot write alternative text for them.
