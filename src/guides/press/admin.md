# Press administration

## Work with lists

Use **Posts**, **Pages** or a custom content list to find items. Each page has its own select-all checkbox, and selection carries across pages. **Select all matching items** selects the editable items in the current search and filters. Changing a filter clears selection.

**Bulk edit** changes status or author or adds and removes categories and tags. **Move to Trash** is available for selected items. Press saves up to 100 items per transaction and lists individual failures, including items edited after they were selected. Use **Undo** from the notice within 15 minutes. A chunk can be undone while its saved item versions still match.

To restore a single item later, select **Trash**, search by title and select **Restore to draft** below the title. Review the draft before publishing again.

**Quick edit** changes title, slug, status, date, author, categories and tags. Enter a publication date in the site's time zone. Published items accept past dates, and scheduled items accept future dates.

## Terms and taxonomies

Open **Categories**, **Tags** or **Taxonomies**. Custom taxonomy definitions have a key, a name, a description and switches for parent terms and public archives. Assign a custom taxonomy to a content type in **Settings → Content types**.

For a hierarchical taxonomy, select a parent when editing a term. The term list indents descendants. Deleting a term moves assignments and children to its parent when it has one. At the root, deletion removes the term from items and children become root terms. Merging reassigns items to the selected term in the same taxonomy. Former public term URLs redirect to the replacement or to the posts index.

## Media and menus

In **Media**, switch between Grid and List, search by filename, or filter by file type and UTC upload month. **Attachment** opens the signed-in detail page with metadata and the original download. Select files and confirm a single bulk deletion. Press retains files in use and reports the references the signed-in user can see.

In **Appearance → Menus**, open a saved menu and choose **Delete menu**. The confirmation names assigned areas. Confirming deletes the menu and clears its assignments.

## Writing settings

**Default post status** sets the starting point for new posts. Choose **Draft** for work in progress or **Pending review** if an editor should review submissions. Publishing still depends on the writer’s [role](guide/people.md).

## Reading settings

Choose published pages for **Front page**, **Posts page** and **404 page**. Use **Posts per page** to limit the number of entries in a list. Check the home page and a missing address in a private window after saving.

## Media settings

**Maximum upload size (MiB)** accepts 1 to 32. Enter comma-separated MIME types, such as `image/png`, in **Allowed media types**. See [upload troubleshooting](guide/problems.md#an-upload-failed).

## Permalinks settings

**Redirect status** controls permanent redirects. Both 301 and 308 signal a permanent move. For individual old paths see [Redirects](guide/sharing.md#2-send-old-links-to-the-post).

## Search and discovery

Administrators can [manage the discovery files](guide/sharing.md#4-manage-discovery-files) in Settings. Migration 028 seeds each site's versioned `site.discovery` setting. Existing sites start with sitemaps on, the original crawler rules and `llms.txt` off. A backup includes the setting with the site database.

The featured link search matches literal title text in any letter case, including Ukrainian and German. The picker returns the first 30 matches by publication date. Retry a failed preview to keep working with the same draft.

Static exports include enabled discovery files for every content language. The exporter follows featured links even when sitemaps are off. Regenerate the mirror after changing these settings.

The preview uses `POST /api/v1/discovery/preview` and accepts the proposed setting in `value`, an optional content language in `language`, and an optional title in `search`. It never saves a change. Use the regular settings endpoint with the current ETag to save. Both operations require an administrator with settings management access.

Press builds links from current canonical paths, the configured public origin and the language prefix. It resolves featured IDs again on each generation. Unavailable links and empty sections disappear from public output. Switching off sitemaps also disables direct access to their component files. The crawler editor accepts comments, User-agent, Allow and Disallow. Keep confidential information out of public rules, descriptions and headings.

## Content types

Use a separate type for entries with a shared structure, such as events. Set **Name**, **Plural name** and **Slug**, then choose the taxonomies needed for this type. Check the public URL base before sharing links.

## Custom CSS

Use **CSS code** for style rules specific to this site. Check the byte count below the editor before you select **Save**. Open the public site to check the result. See **Revisions** for earlier changes or use [Global styles](guide/themes.md) for colours and fonts.

## CLI

Run these commands as an administrator or use `--as LOGIN` to select an actor. Add `--site HOST` on a network and `--json` for machine-readable output.

```text
press term list --taxonomy category
press term create --taxonomy category --name "Field notes" --slug field-notes
press term merge SOURCE_UUID TARGET_UUID
press term delete TERM_UUID
press content bulk bulk.json
press menu delete MENU_UUID
```

For `press content bulk`, supply 1–100 distinct item IDs and their versions from `press content list --json` or `press content get --json`. Set at least one of `status`, `author_id`, `add_terms` or `remove_terms`. Use `"status": "trash"` by itself for Trash. This example publishes an item and adds a term.

```json
{
  "items": [
    {"id": "00000000-0000-4000-8000-000000000001", "version": 2}
  ],
  "status": "published",
  "add_terms": ["00000000-0000-4000-8000-000000000002"]
}
```

A partial bulk failure exits with code 3 and reports the committed count, failed IDs and Undo receipt in JSON mode. Term and menu commands return the usual usage, missing-record, conflict and permission exit codes.

## Concurrent editing

When another editor has a post open, the editor shows who holds the lease. **Take over** moves the lease to your tab. The other tab keeps its unsaved text and blocks in local session storage and can recover them with **Recover draft**. Press still checks the item version when saving.
