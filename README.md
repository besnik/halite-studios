# Halite Studios

The website of **Halite Studios** — the label of Slavomir Hudak's hobby projects.

- **Site:** https://halitestudios.dev/

## Projects

| Project | What it is | On this site |
|---|---|---|
| [Setlist](https://github.com/besnik/setlist) | Setlist and songbook app for guitarists and musicians | `/playsetlist/` |

## How the site is built

Plain HTML and CSS, no build step. The studio home page lives at the root of the repository, with its Slovak translation in `sk/`; each project has its own folder. `home.js` draws the home page's faint particles and tilts the logo; the page works without it.

The site is the Cloudflare Worker `www` with static assets only ([wrangler.jsonc](wrangler.jsonc)). GitHub Actions publish every merge to `main` ([deploy.yml](.github/workflows/deploy.yml)) and every pull request as a preview ([preview.yml](.github/workflows/preview.yml)), with the `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` secrets of the repository. The token is a custom Cloudflare API token with only *Workers Scripts: Edit* and *Account Settings: Read*, for this account only (the same as the Setlist app's). When it expires or leaks: create a new one with the same permissions, replace the secret, delete the old token. The domain `halitestudios.dev` is attached to the Worker once in Cloudflare (*Workers & Pages → www → Domains*), so the token needs no right to change domains; `workers.dev` serves only the previews. Files that are not part of the site are listed in [.assetsignore](.assetsignore).

Working on the site (people and AI agents): read [AGENTS.md](AGENTS.md).

## Licence

© 2026 Slavomir Hudak. All rights reserved — see [LICENSE](LICENSE).
