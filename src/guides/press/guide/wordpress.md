# Coming from WordPress

Move a copy of your writing to Press and check it before you send readers there. Keep the WordPress site running while you try this. You need access to both admin areas.

## 1. Get the export

1. In WordPress, open “Tools” → “Export”. Choose “All content” and select “Download Export File”. Save the XML file somewhere private. It can contain unpublished work and personal information.
2. Keep a separate copy of the WordPress uploads folder. The XML describes attachments. It does not contain the original pictures. Keep your themes and plugin settings for reference when you recreate the design.
3. [Install Press](install.md) and choose **Blank** on a private test site. If you already have work there, [back it up](backups.md) first. Applying an import can publish material immediately.

## 2. Review without publishing

1. In Press, open **Tools** → **Import**. Under **WordPress XML export**, choose the XML file. For a file over 64 MiB, use the [command line instructions](../import.md).
2. Select **Run dry run**. Check the original site address in **Dry-run report**. This step leaves the content unchanged and does not contact WordPress.
3. Select **Download report**. Keep the report with your export. Read any findings before you continue. A redirect candidate is an old address that Press might be able to forward. It is not a promise that the link works.

![Review of a WordPress file before applying it, with the media host empty](images/wordpress-review.png)

## 3. Import and check the copy

1. For this rehearsal, leave **Approved HTTPS media hostname** empty. Press will skip remote downloads. For the actual move, see [media import options](../import.md) for a local uploads folder, a ZIP or one approved HTTPS host.
2. Choose **Apply reviewed import** once. Leave the screen open until you see the numbers imported and skipped. Choose **Download import results** and check for skipped material.
3. With the same XML file selected, choose **Verify imported content**. Compare each line of **Verification report** with the original. For one post and one page, expect one of one in both rows. Investigate missing items or differences before switching sites.
4. Open **Posts** and **Pages**. Find a familiar title in each. In a private window, try an old link on the new site by keeping its path or query, for example `/?p=40` for WordPress post 40. Check the destination, text, pictures and links. [Redirect missing addresses](sharing.md#2-send-old-links-to-the-post) and review any missing media.

## 4. Find familiar tasks

| In WordPress | In Press |
| --- | --- |
| Posts → Add Post | **Posts** → **Add new** |
| Pages → Add Page | **Pages** → **Add new** |
| Media → Library | **Media** |
| Posts → Categories | **Categories** |
| Posts → Tags | **Tags** |
| Comments | **Comments** |
| Appearance → Themes | **Appearance** |
| Appearance → Menus | **Appearance** → **Menus** |
| Users → All Users | **Users** |
| Settings → General | **Settings** → **General** |

Before the final move, agree when editing will stop on WordPress. Repeat the import on a clean destination using the latest export. Press recognises previously imported IDs and can skip them on a repeat run. Recheck the copy before you [go live](go-live.md).
