# Opesora website

Landing pages for the two free Opesora programs. German is the default at `/`, English is under `/en/`.

| Page | German | English |
| --- | --- | --- |
| Home | `/` | `/en/` |
| Opesora Press | `/press/` | `/en/press/` |
| Opesora Desktop Lite | `/desktop-lite/` | `/en/desktop-lite/` |
| Press user guide | English only | `/en/press/guide/` |
| Desktop Lite user guide | English only | `/en/desktop-lite/guide/` |
| Privacy | `/datenschutz/` | `/en/privacy/` |
| Legal notice | `/impressum/` | `/en/legal-notice/` |

## Preview

```sh
node build.mjs
py -m http.server 8766 --directory dist
```

Open [German](http://127.0.0.1:8766/) or [English](http://127.0.0.1:8766/en/). The text is in `src/copy.de.mjs` and `src/copy.en.mjs`, the layout in `build.mjs`, styles and pictures in `public/assets`.

## User guides

`guidesOnline` in `src/site.mjs` decides which guides are on the website.

Assistants can read the same text: every guide page also exists as `index.md`, `/llms.txt` lists the pages and `/llms-full.txt` holds them all.

The guides are written in the repositories of Press and Desktop Lite. `src/guides` holds a copy, so that the website builds on its own. Do not edit the copy. When a guide has changed, fetch it and read the difference before you commit:

```sh
node sync-guides.mjs --press D:/path/to/press --lite D:/path/to/desktop-lite
node build.mjs
node check.mjs
```

Desktop Lite chapters that nobody has written yet are left out. `check.mjs` finds broken links, missing pictures and wrong section links in the whole site. The note about the version or the pilot on every page is `guideNote` in `src/copy.en.mjs`.

`src/guide.mjs` turns the Markdown into pages with [marked](src/vendor/marked/LICENSE) 18.4.4, which is included, so there is nothing to install.

## Legal pages

The text is in `src/legal`. A page with [gaps] or its draft note is left out of the build, together with its link in the footer. `node build.mjs --draft` shows it for review. Never publish a build made with `--draft`.

To finish a page, fill the gaps in both languages and delete the line that starts with `>`. Change the privacy page whenever Desktop Lite or its servers handle data differently.

## Turn on a download

Set `press` or `lite` in `src/site.mjs` to the public download address and build again. Until then the pages say that the download is being prepared.

Desktop Lite is downloaded from this website. The programs are not in the repository, because it is public and they are large. Build the packages in the Desktop Lite repository, then run:

```sh
node stage-downloads.mjs D:/path/to/desktop-lite
```

It copies them to `downloads/` and writes sizes and checksums to `src/downloads.json`. The build stops when a file is missing or differs.

When a version changes, update both copy files. The version appears in the facts line under each headline and in the status table on the home page.

## Pictures

The screenshots use invented sample data. Each exists as `NAME-1600.webp` and `NAME-800.webp`. Desktop Lite pictures end in `-de` or `-en` to match the page. The font is Schibsted Grotesk, licensed under the [SIL Open Font License](public/assets/fonts/OFL.txt).

## Publish

```sh
node build.mjs
node check.mjs
npx wrangler deploy
```

`wrangler.jsonc` attaches `opesora.com`. The domain and the Cloudflare login belong to the owner, so publish only with their approval. Email for the domain uses separate DNS entries that this does not touch.
