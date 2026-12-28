# Install Press and sign in

At the end of this page, Press runs on your own computer and you are signed in. Only you can see the site at this point, so it is a safe place to try things.

Press is one program. You do not need to install a database or a web server first.

## 1. Unpack the download

Pick the file for your computer.

| Computer | File |
| --- | --- |
| Windows | `press-0.11.0-windows-amd64.zip` |
| Mac with an Apple chip | `press-0.11.0-darwin-arm64.tar.gz` |
| Mac with an Intel chip | `press-0.11.0-darwin-amd64.tar.gz` |
| Linux | `press-0.11.0-linux-amd64.tar.gz` |
| Linux on ARM | `press-0.11.0-linux-arm64.tar.gz` |

Unpack it into a new folder that you want to keep, such as `my-site`. Press stores your site inside this folder. To make sure that the download is complete and unchanged, follow [Download and verify](../install.md#download-and-verify).

## 2. Start Press

Open a terminal in that folder. On Windows 11, right-click an empty part of the folder and choose "Open in Terminal". Then type the command for your system and press Enter.

On Windows:

```powershell
.\press.exe serve
```

On a Mac or Linux:

```sh
./press serve
```

If your Mac refuses to open the program, see the note in [Download and verify](../install.md#download-and-verify).

After a moment you see a line that starts with `Setup URL:`. Leave this window open. Press runs for as long as the window is open.

## 3. Create your account

Copy the whole address after `Setup URL:` into your browser. Keep it to yourself, because anyone who has it can set up the site.

![The Set up Press page with a login, an email address, a password and a site title](images/setup.png)

1. In **Login**, enter a short name for signing in.
2. In **Email**, enter your address.
3. In **Password**, enter 15 to 128 characters. A few unrelated words are easy to remember.
4. In **Site title**, enter the name of your site. You can change it later.
5. Select **Create administrator**.

## 4. Choose how to begin

![The three choices: Blank, Writer’s blog and Company](images/choose-a-starter.png)

- **Blank** gives you an empty site.
- **Writer’s blog** and **Company** give you a finished design with example text and pictures, which you replace with your own.

You can choose a starter only while the site is empty, so take one now if you are not sure. Select **Continue**.

You are now signed in. **Blank** takes you to the dashboard. The other two show you the new site. Select **Dashboard** at the top to start editing.

Next: [Your first site](first-site.md).

## Stop, start and sign in again

- To stop Press, click the terminal window and press Ctrl+C.
- To start it again, open a terminal in the same folder and type the same command. In a different folder, Press starts a new, empty site.
- To sign in, open `http://127.0.0.1:8080/admin/` in your browser.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| The browser cannot open the address | Check that the terminal window is still open. |
| The setup address no longer works | In a second terminal in the same folder, type `.\press.exe setup-link --rotate`, or `./press setup-link --rotate` on a Mac or Linux. It gives you a new address using the running local server’s port. If you stopped the server, start it first. |
| Press stops with a message that starts with `listen tcp` | Another program already uses the address. Add `--addr 127.0.0.1:8090` after `serve`, and use 8090 in place of 8080 in every address. |
