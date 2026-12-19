# Halite Studios

The website of **Halite Studios** — the label of Slavomir Hudak's hobby projects.

- **Site:** https://www.halitestudios.workers.dev/ (not deployed yet)

## Projects

| Project | What it is | On this site |
|---|---|---|
| [Setlist](https://github.com/besnik/setlist) | Setlist and songbook app for guitarists and musicians | `/setlist/` |

## How the site is built

Plain HTML and CSS, no build step. The studio home page lives at the root of the repository; each project has its own folder.

The site is the Cloudflare Worker `www` with static assets only ([wrangler.jsonc](wrangler.jsonc)). Workers Builds, connected to this repository in the Cloudflare dashboard, publishes every merge to `main` and gives every other branch a preview address. Files that are not part of the site are listed in [.assetsignore](.assetsignore).

Working on the site (people and AI agents): read [AGENTS.md](AGENTS.md).

## Licence

© 2026 Slavomir Hudak. All rights reserved — see [LICENSE](LICENSE).
