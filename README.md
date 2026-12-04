# ShipYard

A thoughtfully curated catalog of outdoor gear, built with Next.js and TypeScript.

## Live site

[https://monkeydluffy-nerd.github.io/shipyard/](https://monkeydluffy-nerd.github.io/shipyard/)

## Lighthouse

**Mobile Performance: 95/100** on the production static export (Lighthouse CLI; repeated local runs scored 90 and 95). The GitHub Pages environment currently only permits deployment from `main`, so the live URL will publish after this PR is merged and will then be measured there.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/shipyard/](http://localhost:3000/shipyard/).

To generate the GitHub Pages static export:

```bash
npm run build
```

The export is written to `out/`.
