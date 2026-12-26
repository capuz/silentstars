---
repo: "garagon/aguara"
name: "aguara"
description: "The open source security engine for AI agent and supply-chain trust."
readmeQualityOk: true
url: "https://github.com/garagon/aguara"
homepage: "https://aguarascan.com"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["ai-agents", "mcp", "prompt-injection", "security", "devsecops", "supply-chain-security", "github-actions", "npm", "pnpm", "pypi"]
stars: 95
forks: 16
openIssues: 0
closedIssues: 23
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-17T21:13:42Z"
lastCommitAt: "2026-12-26T12:01:32Z"
lastReleaseAt: "2026-03-11T16:54:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 45
maintainers: ["garagon", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/66912169821f57a028bb422f3fc6e4e7c4eefa07f01eee9f4a62fb4e6dc75b17/garagon/aguara"
fundingLinks: ["GITHUB:https://github.com/garagon"]
discussionCount: 0
---

A pull request can change which commands your coding agent runs without asking. A dependency can run an install script before your application starts.

**Run `aguara audit .` before installing dependencies or giving an agent access.** Aguara checks skills, instructions, tool settings, CI workflows and dependencies. The report points to the package or line to review.

One binary. Offline by default. Aguara never executes the code it inspects, calls an LLM or sends telemetry.

## Quick start

Install with Homebrew or [download a release](https://github.com/garagon/aguara/releases/latest) for Linux, macOS or Windows. See [installation](#installation) for Docker, Go and signature verification.

```bash
brew install garagon/tap/aguara
```

From the project you want to review:

```bash
aguara audit .
```

**Try the [sample lockfile](https://github.com/garagon/aguara/blob/HEAD/internal/packagecheck/testdata/bun-alias-compromised/bun.lock).** It declares a dependency named `safe-ipc`. From the root of this repository, run:

```bash
aguara audit internal/packagecheck/testdata/bun-alias-compromised
```
