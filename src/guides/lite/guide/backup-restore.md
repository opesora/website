# Back up and restore

There are two kinds of copies. You need both.

| | Backup file | Automatic restore point |
| --- | --- | --- |
| Who makes it | You | The app |
| Where it is | Where you save it, for example on a USB stick | On this computer |
| Helps after a mistake | Yes | Yes |
| Helps if the computer is lost or broken | Yes | No |
| Protected with | Your passphrase | Your user account |

## Save a backup file

A backup file contains one business. Repeat the steps for each business.

1. Press the name of your business at the top left. If you want to back up another one, press **Open** next to it first and come back.
2. Press **Back up business**.
3. Enter a **Recovery passphrase** with at least 12 characters, and enter it again under **Repeat passphrase**.
4. Press **Choose backup location** and choose a USB stick or another place that is not this computer.
5. Change the file name so that it shows the business and the date, for example `studio-atlas-2026-12-28`. The app always suggests the same name, and it does not write over an older file.
6. Save.

![The form with two passphrase fields and the button Choose backup location](images/backup-save.png)

The app confirms that the backup is saved. The date is now under **Last export**.

A small second file appears next to the backup. Its name ends with `.journal-head.json`. It holds a check number and no business data. Keep both files together. You need only the `.opesora` file to restore.

*Nobody can open the file without the passphrase, and we cannot help you if you lose it.* Write it down and keep it in another place than the backup.

Save a backup at the end of each working day on which you changed something, and always before you install a new version.

## Check your restore points

The app makes restore points by itself: when it starts, every 15 minutes while it is open, and when you close it. It keeps up to seven copies of each business and skips a copy if nothing has changed.

1. Press the name of your business at the top left.
2. Press **Automatic restore points**.
3. The newest copy is at the top. It should say **Verified**. This means that the app has opened the copy again and checked it.

![Two restore points, both verified, each with the button Review copy](images/restore-points.png)

Press **Back up changes now** to make a copy at once, for example before you try something new.

## Go back to a restore point

Use this if you made a mistake in the open business.

1. Open **Automatic restore points** as described above.
2. Press **Review copy** next to the time to which you want to go back.
3. Compare the two columns. **Current** is your business now. **After restore** is what you will have.
4. Press **Confirm restore**, or **Cancel** to change nothing.

![The comparison: one sales document now, none after the restore](images/restore-review.png)

In this picture one quote would disappear, because it was written after the copy was made. Everything that you did after the copy is missing afterwards.

## Undo a restore

The app keeps the version from before the restore.

1. Press the name of your business at the top left.
2. Press **Review previous copy**.
3. Check the columns and press **Confirm restore**.

## Restore from a backup file

Use this on a new computer, or if the restore points are gone.

1. On the start screen, press **Restore from file**. If you are already working in the app, press the name of your business at the top left first.
2. Enter the passphrase of the backup.
3. Press **Select backup to verify** and choose the `.opesora` file.
4. Check the name and the numbers. Nothing has changed yet.
5. Press **Confirm restore**.

If the business is not on this computer, the app adds it. If it is already there, the backup replaces it, and you can [undo this](#undo-a-restore).
## Take your data with you

You can also save a business as ordinary files that other programs can read, for example for your adviser or for a new start.

1. Press the name of your business at the top left.
2. Press **Save everything as files** and choose a place.

You get one ZIP file with:

- tables of customers, suppliers, services, documents, bills, bookings, balances and open amounts (CSV),
- your original PDFs, e-invoices, bills and receipts,
- the Excel file `start-again.xlsx`. The guided setup of a new business [reads it](import-formats.md). It brings customers, suppliers, services, open amounts, bank and cash. All other balances become one amount.

*The files are not encrypted, and this is not a backup.* Only a backup file brings back the same books with their history and numbers.


## Test your backup

A backup that nobody has tried is only a hope. Once in a while, do steps 1 to 4 of [Restore from a backup file](#restore-from-a-backup-file) and then press **Cancel**. You then know that the file and the passphrase work.

## If something does not work

| Message | What to do |
| --- | --- |
| **Incorrect passphrase or damaged backup. Check the passphrase or choose a verified copy.** | Type the passphrase again. Look at capital letters and the keyboard language. If it still fails, use an older backup. |
| **Passphrases must match.** | The two fields are different. Enter both again. |
| **Automatic backup failed** | Check that the disk is not full. Then press **Retry backup**. |
| **Damaged or key unavailable** | This copy cannot be used. Choose another one, or a backup file. |
