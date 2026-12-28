# Go live

A reader should be able to open your site at its own HTTPS address, follow a link and read a post without signing in. You should be able to receive mail from Press and recover the site if something goes wrong.

## 1. Prepare a private copy

1. Choose one address, for example `https://www.example.com`. Use your own domain throughout. Decide who will change the domain settings and who can restore them.
2. Pick a published post with a title and sentence you recognise. If you have none yet, [publish a short welcome](write-a-post.md). Keep its address for the final check.
3. Pause editing, [make a backup](backups.md) and keep the downloaded ZIP on a different device. Give your host the [server instructions](../install.md#run-as-a-linux-service). Ask them to prepare a private copy with the same database, media and themes. A local address such as `127.0.0.1` only works on your computer.
4. Ask the host to stop Press before copying the data folder. Include `backups/managed` and transfer the original setup key securely. Keep the same database type. Keep the original site intact until you have checked the copy.

## 2. Connect the domain

1. Ask your host for the exact DNS record for your chosen name. Save the old value. In your domain provider’s DNS panel, change only that website record when the host is ready. Leave the mail records alone.
2. Ask the host to set up a certificate covering that name, renew it automatically and redirect HTTP to HTTPS. For a reverse proxy, give them the public address for `PRESS_BASE_URL`. They should restrict `PRESS_TRUSTED_PROXIES` to the proxy’s address range and keep the Press listener private.
3. Open the public address. Stop if the browser warns about the certificate, the wrong site appears or Press asks you to create an administrator again. Ask the host to check the domain, certificate and data folder before entering a password.

## 3. Send a test message

1. Sign in at `/admin/` on the HTTPS address. Open **Tools** → **Backups**. Find the backup you made before the move and choose **Download**. If it is missing, [check the copy](backups.md) with your host. Then open **Settings** → **Mail**.
2. Enter the **SMTP host**, **Port** and **TLS** option supplied by your mail provider. Use an approved **Sender email**. If required, enter **SMTP username** and ask your host to [set the password privately](../install.md#mail-and-readers). Select **Save mail settings**.
3. Put your own address in **Test recipient**. Select **Send test message**. Under **Tools** → **Outbox**, choose **Refresh Outbox**. Look for the test message and check the receiving inbox too. If it is missing, [check delivery](problems.md#mail-does-not-arrive).

## 4. Check before announcing the site

Work through this list before retiring the old site.

- In **Tools** → **Backups**, select **Create backup**. Move over the new row, choose **Download** and store the ZIP privately.
- Open **Tools** → **Site health** → **Check again**. Under **Passed checks**, compare **Base URL** with your chosen address. Look for **HTTPS**, **Mail delivery** and **Last backup**. Investigate outstanding warnings.

![Site health showing successful HTTPS, mail and backup checks on a test domain](images/launch-health.png)

- In a private window, type the home address starting with `http://`. Check that it ends up on HTTPS. Follow the post title and check the address and text. Try the same link on a phone. Opening `/admin/` as a visitor should ask you to sign in.

If a check fails, hold the announcement. If readers cannot reach the right site, coordinate a return to the saved DNS value with your host. Keep both copies until you have accounted for any new messages or edits.

Next, [write and publish a post](write-a-post.md).
