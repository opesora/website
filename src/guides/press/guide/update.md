# Update Press

You can try a new version on a copy of your site while keeping the old version and its data together. If the check fails, you can reopen the original.

These steps are for a local installation with the usual SQLite database in the hidden `.opesora-press` folder. If someone hosts your site, ask them to handle the update. For a service, a separate data location or PostgreSQL, use the [operator instructions](../install.md#back-up-and-upgrade).

## 1. Keep a way back

1. Open a published post and save its address. Note its heading and a line of text so you can recognise it later.
2. [Make a backup](backups.md) and keep it outside the site folder. Ask anyone else using the site to finish editing. Leave the site closed to new work until you have checked it.
3. [Download and verify](../install.md#download-and-verify) the new release. Unpack it in a new folder. Leave the original program in place. Wait before starting the new one.
4. Stop the old Press with Ctrl+C in its terminal. Wait for the command prompt.
5. Show hidden files in your file manager. Copy the entire `.opesora-press` folder into the new folder alongside the new program. Check that the copy includes `press.db`, the setup key and your media. Leave the original folder untouched.

## 2. Try the update

1. Open a terminal in the new folder. On Windows run `.\press.exe migrate --dry-run`. On macOS or Linux run `./press migrate --dry-run`. This lists pending database changes. If you see an error, stop and check the folder and configuration.
2. Run `.\press.exe serve` or `./press serve` there. Press applies the changes on startup. If you see a new setup address, stop. Check that the copied data folder is in the right place before continuing.
3. Sign in at `/admin/`. Under **Tools**, select **Site health** and choose **Check again**. Look for pending migrations or errors.
4. Open the saved post. Check the title, text, pictures and layout. If everything works, use the new folder for future starts.

## 3. Go back if needed

1. Stop the new program. Keep its folder in case you need to recover recent work.
2. Start the old program from its original folder, with its original database. Never point it at the upgraded copy.
3. Sign in and check the same post again. Changes made only in the new folder will be absent.

Next, [publish in more languages](languages.md).
