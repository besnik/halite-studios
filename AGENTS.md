# AGENTS.md

Rules for anyone working in this repository — people and AI agents. Read this first, every session. Keep it short.

## Purpose

The website of **Halite Studios**, the label of the owner's hobby projects: a studio home page and one section per project. It is a set of static pages, not an application.

## Language

Everything in the repository — pages, code, comments, docs, commits, branch names, pull requests — is in **English**. Translations of a page, when they come, live next to it (for example `/playsetlist/sk/`).

## Structure

| Path | What it is | Owner |
|---|---|---|
| `/` (files at the root: `index.html`, its translation `sk/`, shared assets) | The studio home page | This repository — edited in a session on `halite-studios` |
| `/playsetlist/` | The landing page of [Setlist](https://github.com/besnik/setlist) | The Setlist project — planned and specified in its repository, edited here |
| `/<project>/` | A future project | That project |

- **One folder per project.** A project changes only its own folder. A change outside it (the home page, shared assets, these rules) is a separate pull request.
- **One source of truth.** A project's page is edited here, never copied from or synced with the project's repository. Planning (milestones, specs, tasks) stays in the project's own repository; this repository has none.
- Links between pages are relative, so the site works on every preview address.

## How pages are built

- **Plain HTML and CSS**, a little JavaScript only when a page cannot do without it. No build step, no framework, no package dependencies.
- Each page sets its `lang` attribute, a title and a description.
- No analytics, cookies or third-party scripts and fonts unless the owner decides so — a project's privacy notice must change with them.
- No secrets in the repository.
- **Everything in the repository is published** except the files listed in `.assetsignore` (dotfiles, Markdown, the licence, `wrangler.jsonc`). A new file that is not part of the site goes there.
- **Licence:** © Slavomir Hudak, all rights reserved ([LICENSE](LICENSE)). Add only content that the owner made or may use; never third-party images, fonts or music without a licence that allows it.

## How changes are made

- **One change = one branch = one pull request.** Never push to `main`; `main` is protected.
- Branch names: `<type>/<short-description>`, e.g. `feat/setlist-page`, `fix/home-links`. Commit messages: `<type>: <summary>`. Types: `feat`, `fix`, `docs`, `chore`, `style`.
- Every pull request gets its own preview address (`pr-<number>-www.halitestudios.workers.dev`, not indexed by search engines; linked in the summary of its *Preview* run); check the change there before asking for review.
- The owner reviews and merges. Merging to `main` publishes the site.
- No milestones, roadmap or task tables here: changes are ad hoc.
- No links to AI sessions or chats and no tool attribution in commits, pull requests or files.
