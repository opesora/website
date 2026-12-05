# Opesora landing page

Landing-page proposal for `opesora.com`. German is the default at `/` and English is at `/en/`. Both editions are generated from the same layout. The visual structure follows the local Canvas Kajlos landing layout, with an Opesora product illustration based on the procurement prototype.

## Preview

```sh
node build.mjs
py -m http.server 8766 --directory dist
```

Open [German](http://127.0.0.1:8766/) or [English](http://127.0.0.1:8766/en/). Edit the localized copy in `src/copy.mjs`, the shared layout in `build.mjs` and the site assets in `public/`.

## Cloudflare Workers

Use the Workers static-assets configuration in `wrangler.jsonc`. For Git-connected builds, connect `opesora/website` in the Cloudflare dashboard, select the production branch, set the build command to `node build.mjs` and use the Workers Builds deploy command `npx wrangler deploy`. Review the deployment URL before attaching `opesora.com` as a Custom Domain. The domain binding is managed in the Cloudflare account.

- [Workers Builds with GitHub](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)
- [Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

## Proposal details

The hero product preview uses fictional cross-team cases. The examples cover finance, IT and software, customer projects, and procurement and operations. The pilot section outlines two ways to start and explains how the scope can grow. Add the approved Opesora contact route and company links when preparing the production release.
