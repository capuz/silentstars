---
repo: "zbrlang/zbr"
name: "zbr"
description: "The rust runtime engine and cli for ZBR, a scripting language for discord bots."
readmeQualityOk: true
url: "https://github.com/zbrlang/zbr"
homepage: "https://zbrlang.org/docs"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["rust", "scripting-language", "discordbot", "engine", "runtime", "beginner-friendly", "dsl"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-05-12T18:01:07Z"
lastCommitAt: "2026-12-27T15:26:03Z"
lastReleaseAt: "2026-06-05T09:01:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: ["itszubariel"]
openGraphImageUrl: "https://opengraph.githubassets.com/98b80ba39fbb4794380988074849e9f99b041f5ecb2aeaa44e4b05cfa06764ff/zbrlang/zbr"
---

# ZBR

ZBR is a scripting language for Discord bots powered by a high-performance Rust runtime engine. 
You write commands as plain `.zbr` files using ZBR functions, no boilerplate, no event handlers, no framework knowledge required.

## Quick Start

Get your bot up and running in seconds:

### Option 1: Webapp Editor (Recommended)
Head over to the [ZBR Webapp](https://app.zbrlang.org) for a zero-setup development experience.
1. Build your commands, manage variables, and tweak settings visually.
2. Press **Run** to launch your bot instantly in the cloud for testing.
3. Your bot is now live for testing!

> **Note:** The Webapp "Run" button is strictly for rapid prototyping and interactive testing. For 24/7 production hosting, you must export your project as a ZIP and use the CLI.

### Option 2: CLI
1. **Install the CLI:**
   [Follow the installation guide in DOWNLOADS.md](https://github.com/zbrlang/zbr/blob/HEAD/DOWNLOADS.md) to install the ZBR CLI.

2. **Initialize a new project:**
   ```bash
   zbr init my-bot
   ```
   This creates your `commands/` folder, `zbr.json` config, and a `.env` file inside of **my-bot**.
