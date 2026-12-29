# Opesora website

Landing pages and user guides for the two free Opesora programs, in German, English, Dutch and Ukrainian. German is the default at `/`. The others are under `/en/`, `/nl/` and `/uk/`.

| Page | German | English | Dutch | Ukrainian |
| --- | --- | --- | --- | --- |
| Home | `/` | `/en/` | `/nl/` | `/uk/` |
| Opesora Press | `/press/` | `/en/press/` | `/nl/press/` | `/uk/press/` |
| Opesora Desktop Lite | `/desktop-lite/` | `/en/desktop-lite/` | `/nl/desktop-lite/` | `/uk/desktop-lite/` |
| All guides | `/handbuecher/` | `/en/guides/` | `/nl/handleidingen/` | `/uk/posibnyky/` |
| Press user guide | `/press/guide/` | `/en/press/guide/` | `/nl/press/guide/` | `/uk/press/guide/` |
| Desktop Lite user guide | `/desktop-lite/guide/` | `/en/desktop-lite/guide/` | `/nl/desktop-lite/guide/` | `/uk/desktop-lite/guide/` |
| Privacy | `/datenschutz/` | `/en/privacy/` | `/nl/privacy/` | `/uk/pryvatnist/` |
| Legal notice | `/impressum/` | `/en/legal-notice/` | `/nl/colofon/` | `/uk/pravova-informatsiia/` |

## Preview

```sh
node build.mjs
py -m http.server 8766 --directory dist
```

Open [the German home page](http://127.0.0.1:8766/). The text of each language is in `src/copy.LANGUAGE.mjs`, the layout in `build.mjs`, styles and pictures in `public/assets`.

## User guides

`guidesOnline` in `src/site.mjs` decides which guides are on the website.

Assistants can read the same text: every guide page also exists as `index.md`, `/llms.txt` lists the pages and `/llms-full.txt` holds them all.

The guides are written in the repositories of Press and Desktop Lite. `src/guides` holds a copy, so that the website builds on its own. Do not edit the copy. When a guide has changed, fetch it and read the difference before you commit:

```sh
node sync-guides.mjs --press D:/path/to/press --lite D:/path/to/desktop-lite
node build.mjs
node check.mjs
```

A translated guide is in `src/guides/PRODUCT/guide/LANGUAGE`. It appears by itself once `README.md` is there. Until then the pages link to the English guide and say so. A translated reference page is in `src/guides/PRODUCT/LANGUAGE`.

The product pages link from a feature to its chapters. The build stops when such a chapter is missing. For a guide without a translation, `chapters` in the copy file gives the names.

Desktop Lite chapters that nobody has written yet are left out. `check.mjs` finds broken links, missing pictures and wrong section links in the whole site. The note about the version or the pilot on every page is `guideNote` in `src/copy.en.mjs`.

`src/guide.mjs` turns the Markdown into pages with [marked](src/vendor/marked/LICENSE) 18.4.4, which is included, so there is nothing to install.

## Legal pages

The text is in `src/legal`. A page with [gaps] or its draft note is left out of the build, together with its link in the footer. `node build.mjs --draft` shows it for review. Never publish a build made with `--draft`.

To finish a page, fill the gaps in every language and delete the line that starts with `>`. Change the privacy page whenever Desktop Lite or its servers handle data differently.

## Turn on a download

Set `press` or `lite` in `src/site.mjs` to the public download address and build again. Until then the pages say that the download is being prepared.

Desktop Lite is downloaded from this website. The programs are not in the repository, because it is public and they are large. Build the packages in the Desktop Lite repository, then run:

```sh
node stage-downloads.mjs D:/path/to/desktop-lite
```

It copies them to `downloads/` and writes sizes and checksums to `src/downloads.json`. The build stops when a file is missing or differs.

When a version changes, update all four copy files. The version appears in the facts line under each headline and in the status table on the home page.

## Pictures

The screenshots use invented sample data. Each exists as `NAME-1600.webp` and `NAME-800.webp`. Program screens end in the language of the page, for example `lite-home-nl`. The scripts in `pictures/` take them from the real programs. The font is Schibsted Grotesk, and Geist on Ukrainian pages, both under the SIL Open Font License ([Schibsted Grotesk](public/assets/fonts/OFL.txt), [Geist](public/assets/fonts/Geist-OFL.txt)).

## Publish

```sh
node build.mjs
node check.mjs
npx wrangler deploy
```

`wrangler.jsonc` attaches `opesora.com`. The domain and the Cloudflare login belong to the owner, so publish only with their approval. Email for the domain uses separate DNS entries that this does not touch.
