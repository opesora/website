# Backups

You can keep a daily copy of your site, save a copy elsewhere and prove that you can get an earlier version back. Practise on a spare site. Restoring replaces the site’s database, media and themes, including changes made since the backup.

After a [domain change](go-live.md), you can still download and restore this site’s earlier backups. If one is missing, ask your host to check the original setup key, database type and `backups/managed` folder. Press skips backups it cannot match to the site. Keep your separate ZIP until you have tested recovery on a spare site.

## 1. Check the schedule

1. As the site owner, open **Tools**, select **Backups** and choose **Backup settings**.
2. Tick **Back up every day**. New sites already have this on. An older site may offer to turn it on after an upgrade.
3. Choose a quiet **Time** in the site’s timezone. The starting time is 03:30. Press needs to be running.
4. Set **Daily backups to keep** and **Weekly backups to keep**. The defaults are seven and four. The example below keeps six and three. Manual backups stay until you remove them.

![A daily backup at 03:30 with a second copy going to a server folder](images/backup-settings.png)

## 2. Keep another copy

1. Ask the person running Press to [prepare a backup folder](../install.md#back-up-a-site) on a separate disk. Under **Copy backups to**, select **Server backup folder**. Another folder on the same disk will also be lost if the disk fails.
2. Select **Save settings**, then **Create backup**. Wait for the new row. Refresh and check the time beside “Copied outside this server”. If the copy failed, check [Site health](problems.md) before relying on it.
3. Move the pointer over the row and choose **Download**. Keep the ZIP somewhere private on a different device. This also works if you have no server folder.

The settings can encrypt outside copies. Keep the passphrase separately. Losing it makes those copies unusable. Local backups remain readable.

## 3. Practise going back

1. On the spare site, note the time of the backup you just made. [Publish a post](write-a-post.md) called “After backup”. Save its address.
2. Return to **Backups**. Find the row from before you published. Choose **Restore** and read the warning.
3. Check the site and date once more. Choose **Restore backup**. Press takes a safety copy first. Expect a brief interruption.
4. Wait for “Backup restored.” If the sign-in screen appears instead, sign back in with the account you used when you made the backup. Check **Posts**, then open the saved address. The temporary post should be gone.

For a real recovery, check [newsletter changes since the backup](../plugins/newsletter.md#restoring-a-backup) before sending anything. To recover on a different server, see [Restore](../cli.md#restore).

Next, [update Press](update.md).
