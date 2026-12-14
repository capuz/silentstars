---
repo: "mozilla-ai/pi-otari"
name: "pi-otari"
description: "Token usage and spend tracking across your Pi agent sessions with otari.ai"
readmeQualityOk: true
url: "https://github.com/mozilla-ai/pi-otari"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["agentic-coding", "llms", "pi-coding-agent"]
stars: 7
forks: 4
openIssues: 3
closedIssues: 19
watchers: 0
contributors: 11
recentReleases: 6
createdAt: "2026-07-20T10:44:52Z"
lastCommitAt: "2026-12-14T10:05:46Z"
lastReleaseAt: "2026-11-24T16:01:15Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 68
maintainers: ["HareeshBahuleyan", "dpoulopoulos", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f130c997f3eca252b77f8cb397c547e5a847025afb69eda8e3a882edce28d19/mozilla-ai/pi-otari"
---

[Pi](https://pi.dev) is a minimal, extensible terminal coding harness, while [Otari](https://otari.ai) is an AI control plane and gateway for routing model requests, managing provider credentials, and tracking usage, budgets, and traces. This extension connects them so Pi can use Otari-managed models.

## Demo

## Requirements

- [Pi](https://pi.dev) 0.81.0 or newer, installed and available as `pi` (older versions can install the package but the extension will remain disabled and show an upgrade message)
- Node.js 22.23.4 or a later 22.x, 24.22.1 or a later 24.x, or 26.12.1 or newer, as Tinfoil's SDK for [private inference](#private-inference) requires
- An Otari workspace API key
- At least one upstream provider and model enabled in your Otari workspace

## Install and use

1. Install the extension from npm:

   ```bash
   pi install npm:@mozilla-ai/pi-otari
   ```

2. Start Pi:

   ```bash
   pi
   ```
