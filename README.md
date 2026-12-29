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

## Downloads

The programs are in the releases of [opesora/dist](https://github.com/opesora/dist/releases). The pages link to them with sizes and checksums from `src/downloads.json`. To offer a new version, build the packages in the repository of the program, then run:

```sh
node stage-downloads.mjs --lite D:/path/to/desktop-lite --press D:/path/to/press
gh release create press-v0.11.1 -R opesora/dist --title "Press 0.11.1 (beta)" --notes-file NOTES.md downloads/press/*
```

The first command collects the files and their checksums in `downloads/`, which is not in the repository. For Desktop Lite the release is called `desktop-lite-v` and the version, and its files are in `downloads/lite/`. To replace the files of a release, use `gh release upload TAG FILES --clobber`. Then run `node check-downloads.mjs`, which downloads every file and compares it with the list, update the README of `opesora/dist`, and publish the website.

A product whose address in `src/site.mjs` is `null` is announced as being prepared.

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
