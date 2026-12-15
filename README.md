# Maintain System website
React 19 + Vite + TypeScript + Tailwind v4 + Framer Motion + React Router.
## Prerequisites
Node 20+ and npm.
## Run locally
`npm install` then `npm run dev`.
## Build
`npm run build` (outputs `dist/`, copies index.html to 404.html for SPA routing on GitHub Pages). `npm run preview` to check.
## Deploy to GitHub Pages
1. Push to a GitHub repo's `main` branch. 2. Settings > Pages > Source: GitHub Actions. 3. The workflow in `.github/workflows/deploy.yml` builds and deploys on each push.
Base path defaults to `/<repo-name>/`.
## Contact form
Create a Formspree form, then add repo variable `VITE_FORMSPREE_ID` (Settings > Variables > Actions). Locally: `.env` with `VITE_FORMSPREE_ID=...`. Until set, the form validates but reports it is not connected.
## Custom domain
Add repo variable `VITE_BASE` = `/`, add a `public/CNAME` file with your domain, set DNS, and enter the domain in Settings > Pages.
## Sitemap
Replace the placeholder domain in public/sitemap.xml and robots.txt; add new pages there.
## Content
Edit `src/data/site.ts`. Anything marked PLACEHOLDER needs real company content.
