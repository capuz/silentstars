---
repo: "EschatiaLabs/localdive"
name: "localdive"
description: "The #1 fully local, free and open source alternative to OpenAI Skydive. Talk to your computer and it does the task: localdive listens, answers, points and clicks with local models on macOS, Windows and Linux. Install with npx localdive, Homebrew or Scoop."
readmeQualityOk: true
url: "https://github.com/EschatiaLabs/localdive"
homepage: "https://localdive.mertkayacs.com"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agent", "computer-use", "desktop-automation", "gui-agent", "linux", "local-ai", "local-llm", "macos", "mcp", "mcp-server"]
stars: 439
forks: 85
openIssues: 30
closedIssues: 46
watchers: 12
contributors: 21
recentReleases: 7
createdAt: "2026-12-15T01:30:06Z"
lastCommitAt: "2026-12-19T16:50:32Z"
lastReleaseAt: "2026-12-19T15:27:48Z"
status: "newborn"
tags: ["needs_contributors", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 29
maintainers: ["mertkayacs", "Tretboot", "luckey8031"]
openGraphImageUrl: "https://opengraph.githubassets.com/f678a7d2088d73f3ff2af1ca24746cf36f7bf8546c3d63055eb4d32d5a209868/EschatiaLabs/localdive"
fundingLinks: ["CUSTOM:https://eschatialabs.com/#sponsors"]
discussionCount: 12
---

localdive listens, answers, points and clicks with models that run on your own Mac, Windows or Linux machine.

https://github.com/user-attachments/assets/b92372a7-d7c9-4b97-8861-c4478f78353d

Start it once and speak. It stays ready in the background and keeps listening while it thinks, replies and works. Connect Claude, Cursor, Codex, Hermes Agent or another MCP client, and that agent gets local screen, input and voice tools.

> Want to support us? For sponsorship inquiries: **[founders@eschatialabs.com](mailto:founders@eschatialabs.com?subject=Sponsorship%20inquiry%3A%20localdive)**. We also accept GPU sponsorships.

## Install

Install and start [Ollama](https://ollama.com) 0.12.11 or newer first. The default models run there, and the decider reads first-token logprobs from it. Then pick the line for your system.

**Any OS with Node.js 18 or newer.** Run it once without a global install:

```sh
npx localdive
```

Or keep the `localdive` command on your machine:

```sh
npm install -g localdive
```

**macOS and Linux with Homebrew:**

```sh
brew install eschatialabs/tap/localdive
```

**Windows with Scoop**, in PowerShell:
