# Common problems

You can get back into the admin, check why mail or a file failed and undo a change to the site. Start with the problem you see.

## I lost my password

1. Open `/account/sign-in` on your site. This screen calls the password a passphrase. Follow **Forgot passphrase?**
2. Enter your account **Email** and select **Send reset link**.
3. Follow the link in your inbox. Enter a new **Passphrase** and select **Save new passphrase**.
4. Return to `/admin/` and sign in with the new password. If the email never came, ask another administrator to check delivery below.

## I lost my authenticator

1. Sign in with your password. Enter one unused recovery code in **Authenticator or recovery code** and select **Verify code**. Cross that code off your list.
2. If you have lost the codes too, ask the site owner for an [authenticator reset](../accounts.md#profile-and-two-factor-sign-in). This signs you out on other devices.
3. Sign in again and [set up the replacement](people.md#3-add-a-second-sign-in-check). Keep the new codes.

## Check the site

1. Open **Tools** and select **Site health**. Select **Check again**.
2. Read the warnings first. Look below them for failed jobs, plugin faults and pending migrations. On a new local site there may be no backup or successful mail delivery yet.
3. After correcting a problem, return here and check again.

![Site health showing backup, mail and HTTPS warnings on a new local site](images/health.png)

## Mail does not arrive

1. Under **Settings**, open **Mail**. Ask your mail provider for **SMTP host**, **Port** and the **TLS** option. Enter those and the **Sender email**. For authenticated mail, enter **SMTP username** and ask your operator to [configure the password](../install.md#mail-and-readers).
2. Select **Save mail settings**. Enter your own address in **Test recipient** and choose **Send test message**.
3. Open **Tools**, then **Outbox**. Select **Refresh Outbox**. With the host blank, messages stay here. Treat reset links as private.
4. Look for the test message. A sent status means the mail service accepted it. If your inbox is empty, check junk mail and the address. For a failure, check the provider’s settings against the error before trying again.

## An upload failed

1. Open **Media** and read the size limit above **Choose files**.
2. Check that the file opens on your computer. An empty file fails even though it fits under the limit. Save a copy with some content, or reduce a large file.
3. Select **Choose files** again. Check for the filename in the library.

## The site changed after an activation

1. If a theme caused the problem, [bring back the previous theme](themes.md#1-try-another-theme). Check the same public page again.
2. If a plugin caused it, open **Plugins**. Find the recently activated plugin and select **Deactivate**. Refresh the public page in a private window. Leave the plugin installed while you investigate.
3. Give the operator the plugin name, page and time of the failure. If pasted code caused the problem, see [Safe mode](../install.md#safe-mode).

[Look up a word in the glossary](glossary.md).
