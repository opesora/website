# Writing assistant

You can ask for a clearer sentence and compare it with the original before changing your draft. The assistant is optional. A site administrator chooses the service that receives your words.

## 1. Connect the service

If the sparkle button is already in your block toolbar, skip to step 2.

This example uses Ollama. You need a running service and the name of a model installed there. Ask whoever runs Press for those two details. The address must work from the computer running Press.

1. Open **Plugins**. Under **Included with Press**, find **Writing assistant** and select **Install**.
2. Read the requested access. If you agree, tick **Approve requested access**, then select **Install and activate**.
3. Set **Service** to Ollama. Enter the **Ollama address** and **Ollama model** you were given.
4. Select **Save plugin settings** and wait for confirmation.

For a different port, a hosted service or an API key, see [Writing assistant setup](../plugins/assistant.md).

## 2. Try one paragraph

1. Start a post called “At the lake”. Write “The heron was doing some waiting.” Press Enter and write “A boat passed.”
2. Click the first paragraph. Select the sparkle button, **Writing assistant**, above the words.
3. Check the service named at the top and the text shown underneath. Opening the dialog gives you a chance to check before you send anything.
4. Select **Improve writing**. Compare **Suggested text** with the original at the top. A shorter sentence might lose a detail that matters to you.
5. Select **Replace text** to accept it. To bring back the original, select **Undo**. On a narrow screen, open **More editor tools** first.

![An example suggestion with the original paragraph still in the editor](images/assistant.png)

## 3. Try a title

In **Document**, select **Suggest titles**. Read the dialog and select **Suggest titles** there to send the request. Select a title to put it in your draft. Check it against the story and select **Save draft**.

## What leaves the editor?

A paragraph request includes the selected text and the post title. Instructions and the site’s writing style can go with it. For a title, excerpt or search description, the assistant uses text from across the post, including paragraphs you did not select. Long posts may be cut short.

Ollama can be on another computer. Check who operates the service before sending confidential material.

Next: [Themes, colours and fonts](themes.md).
