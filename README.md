C0ZYF1R3

# docs.boxmineworld.com

The BoxMine World guides and the documentation of its user API, built with [Docusaurus](https://docusaurus.io/).

## Run it

Needs Node.js 22.12 or newer.

```bash
npm ci
npm start       # local site with live reload
npm run build   # static files in build/; fails on broken links
```

Pushing to `main` publishes the site.

## Where things are

| Path | What |
| --- | --- |
| `docs/dashboard`, `docs/panel`, `docs/lunabot` | The guides |
| `versioned_docs/version-old` | The guides of the previous website and panel, served at `/docs/old`. Not maintained |
| `docs/api` | The API guides, written by hand |
| `docs/api/referencia` | One page per area of the API. **Generated: do not edit** |
| `static/openapi.json` | The description of the API those pages come from |
| `static/img/sistema` | Screenshots of the website and the app, all from a demo account: `name.webp` (1600×1000), `m-name.webp` the same on a phone (620×1145) and `app-name.webp` for the app. `<Shot name="..." alt="..." />` shows the right one |
| `static/_redirects` | Old addresses that moved (Cloudflare Pages) |
| `src/css/icons.css` | The Tabler icons that menus use: `sidebar_class_name: ico ico-<name>` |

## Update the API reference

When a route of the API changes, run in its repository:

```bash
bun run openapi:build ../path/to/docsbox/static/openapi.json
```

and here:

```bash
npm run api:pages
```
