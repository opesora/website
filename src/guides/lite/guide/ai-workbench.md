# Try the AI Workbench

The AI Workbench is an experiment. You write in your own words what you need, for example a quote, and an assistant prepares a proposal. You check it and decide. The assistant can save nothing by itself.

*It works only in the example business.* In a business that you create, it says *AI is unavailable for real business data until the access and audit checks pass.* This is also true if the business has sample data. The app has no switch for it.

It is off until you connect it. Everything else in the app works without it.

## What you need

You need one of these:

| **Route** | What it means |
| --- | --- |
| Ollama | A program that runs an AI model on your own computer. The app talks only to your computer. You must install the program and a model yourself. |
| **Connected assistant** | An assistant program that you already use and that supports MCP. This is a way to connect programs. |
| OpenAI, Anthropic Claude or Google Gemini | A service on the internet. You need your own key from the provider, and the provider charges you. |

With an internet service, your message and the data of the chosen document leave your computer. The same can happen with a connected assistant. The app does not send customer names, notes, files or bank details by itself. But it sends everything that you type, so do not type real names.

## Get a proposal

1. Open the [example business](example-business.md), then **Settings → AI Workbench**.
2. Choose the **Route**. For an internet service, enter the key and press **Save key**.
3. Under **Source document**, choose `RO-1042`. The assistant may read the lines of this document.
4. Leave the tick at **Allow draft quote proposals**.
5. Read which data the assistant gets. If the app asks for it, tick **I allow this disclosure for this session.**
6. Press **Test and connect**.
7. Write your request under **Message**, for example `Propose a new quote for two parts and one hour from this order.` Press **Send**.
8. Check the proposal under **Review proposal**. If you change a quantity, press **Recalculate**.
9. Press **Save draft quote** or **Discard**.

![The AI Workbench in the example business with the route, the source document and the permissions](images/ai-workbench.png)

A saved proposal is an ordinary quote draft. It changes no stock and books nothing.

Write everything into one message. The assistant does not remember what you wrote before.

For **Connected assistant**, press **Pair assistant** instead of step 6, and then **Copy configuration**. Paste the text into the settings of your assistant program and write your request there. The text contains a secret key, so do not show it to anybody.

## End the connection

Press **Disconnect**. The connection also ends when you leave the page, and after ten minutes. What was already sent cannot be taken back.

To delete a key of a provider, press **Remove key**.

## If something goes wrong

| You see | What to do |
| --- | --- |
| *Ollama unavailable on this loopback port.* | The program is not running, or it uses another number. Start it and check **Loopback port**. The app suggests `11435`, but Ollama normally uses `11434`. |
| **AI off** and no fields to fill in | You are in a business of your own. Open the example business. |
| The example business does not allow it any more | Somebody pressed **Use for real business** there. This cannot be undone. |
