# ShipYard

A thoughtfully curated catalog of outdoor gear, built with Next.js and TypeScript.

## Live site

[https://monkeydluffy-nerd.github.io/shipyard/](https://monkeydluffy-nerd.github.io/shipyard/)

## Lighthouse

**Mobile Performance: 100/100** on the production static export (Lighthouse 13.7.0, local mobile audit). This score is from the built static export, not the live URL. The GitHub Pages environment currently only permits deployment from `main`, so the live URL will publish after this PR is merged and will then be measured there.

![Lighthouse mobile report for the production static export](./screenshots/lighthouse-mobile-report.png)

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
