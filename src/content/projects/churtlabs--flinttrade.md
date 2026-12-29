---
repo: "churtlabs/FlintTrade"
name: "FlintTrade"
description: "Open-source self-hosted trading software for manual, automated, algorithmic, and AI-assisted workflows."
readmeQualityOk: true
url: "https://github.com/churtlabs/FlintTrade"
homepage: "https://flinttrade.churtlabs.workers.dev"
language: "Python"
languages: ["Python", "TypeScript", "Rust"]
languagePcts: [50, 28, 21]
topics: ["mcp", "python", "react", "typescript", "flask", "pyo3", "rust", "vite", "electron", "fintech"]
stars: 7
forks: 6
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-16T01:43:58Z"
lastCommitAt: "2026-12-29T11:12:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 78
maintainers: ["navaneeshnagarajan", "dependabot[bot]", "mario4tier"]
openGraphImageUrl: "https://opengraph.githubassets.com/a40bc23ae07ff9263c717f3c4038edb5ea2f32dd32984f336194e3f510263b5e/churtlabs/FlintTrade"
discussionCount: 0
---

# FlintTrade

Open-source self-hosted trading software for manual, automated, algorithmic, and AI-assisted workflows.
The FlintTrade backend serves the terminal and API from a single origin
(port 5100), and an optional desktop shell wraps the same backend.

FlintTrade is being rewritten as one native Rust app, in this repository.
Its [desk](https://github.com/churtlabs/FlintTrade/blob/HEAD/apps/desk/README.md) is in development, isn't released, and runs from source only.
This page covers today's app.

Example runs on sample data without a broker. Practice fills market orders on stocks and futures at the live price from a connected broker. The public roadmap is
[ROADMAP.md](https://github.com/churtlabs/FlintTrade/blob/HEAD/ROADMAP.md).

## Quickstart

1. [Build from source](#build-from-source). That is the way in that works today.

   > **Warning**
   >
   > The one-line installer below does not work at the moment. It stops with `The verified Node install carries no Corepack JavaScript`, because the Node release it pins no longer includes Corepack.

   When it works, it provisions its own Python, Node and pnpm under `~/.flinttrade/tools`:
