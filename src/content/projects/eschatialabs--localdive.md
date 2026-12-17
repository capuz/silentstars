---
repo: "EschatiaLabs/localdive"
name: "localdive"
description: "The fully local, free and open source alternative to OpenAI Skydive: audio computer use for Mac, Windows and Linux, all on your machine. Talk to your computer. A decision model picks each action,Deixis points and clicks, listens, VoxCPM or a local voice talks back and language model answers. Use all four parts or only the clicker."
readmeQualityOk: true
url: "https://github.com/EschatiaLabs/localdive"
homepage: "https://localdive.mertkayacs.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agent", "computer-use", "desktop-automation", "gui-agent", "linux", "local-ai", "local-llm", "macos", "mcp", "mcp-server"]
stars: 334
forks: 55
openIssues: 34
closedIssues: 25
watchers: 12
contributors: 7
recentReleases: 3
createdAt: "2026-12-15T01:30:06Z"
lastCommitAt: "2026-12-17T05:25:08Z"
lastReleaseAt: "2026-12-17T05:34:27Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 84
undervaluedScore: 28
maintainers: ["mertkayacs", "luckey8031", "Pybsama"]
openGraphImageUrl: "https://opengraph.githubassets.com/82851166efc3c0fe73038a2f121f1564b722a36c6975fb659bac3f9fb9ede970/EschatiaLabs/localdive"
fundingLinks: ["CUSTOM:https://eschatialabs.com/#sponsors"]
discussionCount: 8
---

> Want to support us? For sponsorship inquiries: **[founders@eschatialabs.com](mailto:founders@eschatialabs.com?subject=Sponsorship%20inquiry%3A%20localdive)**. We also accept GPU sponsorships.

## Demo

## Quick start

Install and start [Ollama](https://ollama.com) 0.12.11 or newer for the default model profiles. The decider reads first-token logprobs. Then install localdive.

The easiest start on any OS is npm. It needs [Node.js](https://nodejs.org) 18 or newer and either [uv](https://docs.astral.sh/uv/getting-started/installation/) or pipx on `PATH`:

```sh
npx localdive
```

To keep the `localdive` command, install it globally instead:

```sh
npm install -g localdive
```

### macOS

```sh
brew install eschatialabs/tap/localdive
```

Homebrew installs uv for you. With Node.js, run `npx localdive` or `npm install -g localdive` instead.

### Windows

In PowerShell:

```powershell
scoop bucket add eschatialabs https://github.com/EschatiaLabs/scoop-bucket
scoop install localdive
```

Scoop installs uv for you. With Node.js, run `npx localdive` or `npm install -g localdive` instead.

### Linux

```sh
brew install eschatialabs/tap/localdive
```
