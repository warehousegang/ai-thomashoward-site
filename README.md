# ai.thomashoward.dev

Static consulting site for Thomas Howard, Applied AI. Plain HTML, CSS and JS, no build step. Served by GitHub Pages.

## Settings to fill in

All outside links live in `config.js`:

- `booking`: Cal.com or Calendly link (empty falls back to LinkedIn)
- `kitFormAction`: Kit form action URL for the checklist signup
- `email`: public contact email

## Go live

1. Squarespace, Domains, thomashoward.dev, DNS, Custom records: add `ai` CNAME `warehousegang.github.io`.
2. This repo, Settings, Pages: deploy from branch `main`, folder `/ (root)`. The custom domain comes from `CNAME`.
3. Once the certificate is issued, tick "Enforce HTTPS".
