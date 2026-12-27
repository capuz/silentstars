---
repo: "kittors/codeProxy"
name: "codeProxy"
description: "🖥️ The official frontend management panel for CliRelay (CLI Proxy API)"
readmeQualityOk: true
url: "https://github.com/kittors/codeProxy"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 39
forks: 29
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-02-11T15:16:10Z"
lastCommitAt: "2026-12-27T16:43:46Z"
lastReleaseAt: "2026-06-17T05:32:22Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 99
undervaluedScore: 59
maintainers: ["kittors"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e68b45590b66fab01022778b2a31cf10c85eab419d26b4266c29be418a093ed/kittors/codeProxy"
---

---

## Contents

- [What it is](#what-it-is)
- [Highlights](#highlights)
- [User portal](#user-portal)
- [Screenshots](#screenshots)
- [How the panel reaches your server](#how-the-panel-reaches-your-server)
- [Develop locally](#develop-locally)
- [Quality gates](#quality-gates)
- [Project structure](#project-structure)
- [Internationalization](#internationalization)
- [Tech stack](#tech-stack)
- [Talking to CliRelay](#talking-to-clirelay)
- [Contributing](#contributing)
- [License](#license)

## What it is

codeProxy is the official management panel for **[CliRelay](https://github.com/kittors/CliRelay)**, a self-hosted gateway that puts AI coding subscriptions (Claude, Codex, Gemini CLI, Antigravity, Grok, Qwen, Kimi…) and provider API keys behind one OpenAI / Anthropic / Gemini-compatible endpoint.

The panel is a single-page React application. CliRelay serves it at **`/manage`** and keeps it up to date on its own, so most people never build it: install CliRelay, open `http://your-host:8317/manage`, and sign in. This repository is for changing the panel itself.

One bundle holds three entrances:
