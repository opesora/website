# Search engines, sharing and statistics

Give your walk report a short description for search results and a picture and invitation for people sharing the link. You can also send visitors from an old address to this report and decide whether to count visits.

## 1. Prepare the link

1. [Start a post](write-a-post.md) called “River walk”. Have a picture ready in [Media](media.md).
2. Open **Document** in the editor sidebar. In **Meta description**, describe what the reader will find, for example “Walking routes by the river.”
3. In **Social description**, try an invitation such as “Come to the river on Sunday.”
4. Select **Choose social image** and use the picture you prepared. Check the crop, title and description in **Social card preview**.
5. Select **Publish** and copy the address from **View post**. Other services decide how to display your link and may keep an older preview for a while.

![The social card preview with the chosen picture and invitation](images/sharing.png)

## 2. Send old links to the post

Press normally takes care of a change to an existing post’s address. To redirect a separate, unused address, try this.

1. Choose **Back to posts**, then open **Tools** and select **Redirects**.
2. Select **Add redirect**. Put `/old-walk` in **Old address**. In **New address**, enter the part of your published address starting with the slash after the site name, for example `/river-walk/`.
3. Select **Save redirect**. In a private window, visit `/old-walk` on your site. Check that the address changes and the correct post opens.

For groups of old links, see [Redirect rules](../install.md#redirect-old-addresses).

## 3. Connect Google if you use it

You need your own Google details. On a private practice site you can check the settings, but Google cannot visit your computer to verify the site.

1. Check your [privacy settings](privacy.md) before counting visits. Remove any older Analytics code from the site to avoid counting twice.
2. In **Plugins**, choose **Install** beside **Google Analytics and Search Console**. Review the request, tick **Approve requested access** if you agree and select **Install and activate**.
3. For statistics, enter the **Analytics measurement ID** beginning with `G-` from your website’s data stream.
4. For site verification, enter the **Search Console verification code**. Use only the value inside `content="…"` from the HTML tag for your URL prefix property. Either setting can be used on its own.
5. Select **Save plugin settings**. Check the home page as a signed-out visitor. With Analytics enabled, try the [consent choices](privacy.md#2-check-the-question).
6. Open `/sitemap.xml` on your site. Follow the posts sitemap to find your report. On a public site, finish verification in Search Console and submit the address of the first sitemap.

See the [Google reference](../plugins/google.md) for what the figures include.

## 4. Manage discovery files

As an administrator, open **Settings** → **Search & Discovery**. The preview shows unsaved changes. Save once for all three tabs. Each site has its own settings.

![Search & Discovery with content types, archive choices and the sitemap preview](images/discovery.png)

1. Under **Sitemap**, keep **Generate XML sitemaps** on. Choose content types and taxonomy archives. Check **Sample URLs** and use **Copy address** to submit the sitemap index to a search engine. Turning off generation removes the index, its parts and the references in `robots.txt`.
2. Under `robots.txt`, edit **Crawler rules**. Start a group with `User-agent: *` and add a rule such as `Disallow: /example/`. You can also select individual AI crawlers. Avoid naming the same crawler in both places. **Restore default rules** resets this tab. The rules are public requests to crawlers. Use private visibility for confidential content.
3. Under `llms.txt`, enable **Publish llms.txt for all content languages**. Enter a public **Site description**. Choose **Add section**, name it and use **Add featured link** to pick published items. Use the title search to find older items. Repeat for each language. Press omits private, password-protected, members-only and noindex items, excluded types and empty sections.
4. Choose **Save settings**. Open the file links in a private window. The default language uses `/sitemap.xml` and `/llms.txt`. A second language such as German uses `/de/sitemap.xml` and `/de/llms.txt`. All languages share `/robots.txt`.

Next, [manage privacy requests](privacy.md).
