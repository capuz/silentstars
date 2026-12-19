---
repo: "sbluemin/fleet-harness"
name: "fleet-harness"
description: "A local-first agent operations platform for running, orchestrating, and supervising persistent Claude Code operations across models, machines, and devices."
readmeQualityOk: true
url: "https://github.com/sbluemin/fleet-harness"
homepage: "https://sbluemin.github.io/fleet-harness/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [74]
stars: 18
forks: 4
openIssues: 0
closedIssues: 13
watchers: 3
contributors: 7
recentReleases: 0
createdAt: "2026-03-17T13:12:17Z"
lastCommitAt: "2026-12-19T16:47:00Z"
lastReleaseAt: "2026-04-30T02:38:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 59
maintainers: ["sbluemin", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b1b2b06fa7251c382b337be4c5eb3f0fd8a6116ed8a176569372ad4cb96f02a/sbluemin/fleet-harness"
---

Run coding agents on your own machine. Give them a goal and review their work in one place.

## Quick start

Fleet needs at least one agent CLI on the host computer. Choose Claude Code, Codex, or Antigravity (`agy`). On macOS and Windows, you can install a CLI from Models → CLI runtimes.

### Desktop app

Download [Fleet Console Desktop for macOS or Windows](https://github.com/sbluemin/fleet-harness/releases/latest). On first launch, the app sets up Node.js and starts your local Console.

### Terminal and browser

With Node.js 20.19 or later, run these commands and open the address printed by `fleet console`.

```bash
npm i -g https://github.com/sbluemin/fleet-harness/releases/latest/download/fleet-console.tgz
fleet console
```

### Your first Objective

1. Open Models in the sidebar. Connect your account under Provider connections and add a model to the routing pool.
2. Create or select a Commodore and add your project folder as a Theater. Each Commodore keeps its own folders and memory.
3. Describe the outcome you want. For example, “Keep each buoy on the map when it goes offline. Test it with the North Sound data.”
