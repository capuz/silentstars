---
repo: "checkfu/kira"
name: "kira"
description: "The last software for small teams optimizing for agents"
readmeQualityOk: true
url: "https://github.com/checkfu/kira"
homepage: "https://kira.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["conductor-alternative", "excalidraw-alternative", "figma-alternative", "grok-bot-alternative", "linear-alternative", "notion-alternative", "slack-alternative", "zapier-alternative"]
stars: 34
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-10T11:51:29Z"
lastCommitAt: "2026-12-29T17:41:05Z"
lastReleaseAt: "2026-12-21T22:44:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 42
maintainers: ["andyrewlee"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d9dd3e1a3bc9a426ad1319e83698688acd152911a2381781ccb4fffbd1fbd22/checkfu/kira"
---

An open-source workspace for small teams optimizing for agents, self-hosted on Cloudflare.

Issues, docs, designs, whiteboards, chat, code, automations, and bots share one SQLite database and one undoable history. Cloudflare runs ~$10–30/month for a small team; AI models are billed separately.

## Quick start

Requires [Bun](https://bun.sh) 1.4+ and [Node](https://nodejs.org) 24 (`.node-version`).

```sh
git clone https://github.com/checkfu/kira && cd kira
bun install
bun run deploy                    # deploy to Cloudflare
```

The command prints `{ app, door }`. Open `app` to sign in and start your workspace. Keep `door` (`<door URL>`) for AI apps, machines, and webhooks.

To try kira locally without a Cloudflare account, run `bun run dev` (~1 min first start). Set `KIRA_OWNER_EMAIL` to change your local sign-in (defaults to `you@example.com`), and `KIRA_DOOR_URL` to a tunnel pointing at your local door to run built-in bots locally.

## Deploy

Deploying requires a Cloudflare account with Workers Paid, R2, and free Zero Trust.
