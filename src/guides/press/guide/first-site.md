# Your first site

At the end of this page, the site has your name, your logo and your first post. This page starts from the **Writer’s blog** example. If you chose **Blank**, skip step 4.

If Press is not running yet, begin with [Install Press and sign in](install.md).

![The Writer’s blog starter with its example essays](images/starter-site.png)

## 1. Open the admin

The public site is what your visitors see. You work in the admin. Select **Dashboard** at the top of the starter site. Visitors do not see this link. You can also add `/admin/` to the address of your site, such as `http://127.0.0.1:8080/admin/`. It is worth a bookmark.

## 2. Give the site your name

The starter keeps the title you entered during setup.

1. Select **Settings**.
2. Check **Site title** and change **Tagline**. The tagline is one short line about the site.
3. Choose your **Timezone**. Press uses it for the dates on your posts.
4. Select **Save settings**.

![General settings with the title, tagline, timezone and logo](images/general-settings.png)

To add a logo:

1. Select **Media**, then **Choose files**, and pick a picture from your computer.
2. Go back to **Settings**.
3. Choose your picture under **Site logo**, and select **Save settings**.

## 3. Use your own name as the author

Your posts show your login until you choose a display name.

1. Select your name at the top right, then **Profile**.
2. Change **Custom display name** and **Biography**.
3. Select **Save profile**.

## 4. Remove the examples

Look around before you delete anything. The examples show what a finished page can look like.

1. Select **Posts**.
2. Tick the box at the top of the table to select every post on this page.
3. Select **Select all matching items** to include the posts on the other pages.
4. Select **Move to Trash**.

If you change your mind, select **Undo** in the message that appears. Later, select the **Trash** tab and search for the title if the post is on another page. Select **Restore to draft** beside the title.

When you move a post to the trash, its comments disappear from **Comments** and the pending count. Restore the post to bring them back with their previous moderation status.

Some example text is in other places:

- Under **Pages**, edit pages such as About, or move them to the trash. If you remove a page, also remove its link under **Appearance**, **Menus**.
- Under **Appearance**, **Areas**, edit **Home notes** and **Footer**. They hold the texts about Mira Hale at the end of the home page and on every page.

## 5. Publish your first post

1. Select **Posts**, then **Add new**.
2. Click the title and type your own.
3. Click below it and write a few lines.
4. Select **Publish**, then **View post** in the message that appears.

You are still signed in. To check what a visitor sees, copy the post address and open it in a private browser window. The **Dashboard** link disappears and the comment form may ask for a name and email address. [Write and publish a post](write-a-post.md) explains the editor in more detail.

## What to do next

- [Take a tour of the admin](admin-tour.md).
- Your site is still only on your computer. To put it on the internet, you need a server and an address with HTTPS. See [Server setup](../install.md#run-as-a-linux-service).
- Press backs up a new site every night while it is running. The backups stay on the same computer. To keep a copy elsewhere, see [Backups](backups.md).
