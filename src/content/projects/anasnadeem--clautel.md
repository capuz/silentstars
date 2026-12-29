---
repo: "AnasNadeem/clautel"
name: "clautel"
description: "Clautel - use Claude code from Telegram"
readmeQualityOk: true
url: "https://github.com/AnasNadeem/clautel"
homepage: "https://www.clautel.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
stars: 23
forks: 8
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-02-20T15:20:11Z"
lastCommitAt: "2026-12-29T17:41:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 32
maintainers: ["AnasNadeem"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a63f1f85283c3f5b4dda85332d2980f28a75a74b47efdc042b44ba5ac42b17d/AnasNadeem/clautel"
---

# Clautel

Use [Claude Code](https://github.com/anthropics/claude-code) from your phone via Telegram.

Run one lightweight process on your dev machine. It connects to Telegram via long polling — no server, no public URL, no ngrok. You get a **manager bot** to add/remove project bots, and a **worker bot** per project that gives you full Claude Code access on mobile.

## Install

```bash
npm install -g clautel
```

## Setup

**1. Create a manager bot** — go to [@BotFather](https://t.me/botfather) → `/newbot` → copy the token.

**2. Get your Telegram user ID** — message [@userinfobot](https://t.me/userinfobot) → copy the number.

**3. Configure and start:**

```bash
clautel setup
clautel start
```

## Usage

DM your manager bot to manage project bots:

| Command | Description |
|---|---|
| `/add TOKEN /path/to/repo` | Attach a new worker bot to a project |
| `/bots` | List active bots |
| `/remove @botname` | Stop and remove a bot |
| `/subscribe` | Get a license or upgrade |
| `/subscription` | View license, billing & cancel |
| `/feedback` | Send feedback or report an issue |
| `/cancel` | Cancel current operation |

Then DM each worker bot directly to use Claude Code:
