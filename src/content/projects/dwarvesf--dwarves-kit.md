---
repo: "dwarvesf/dwarves-kit"
name: "dwarves-kit"
description: "The control plane for proof-based Claude Code SDLC, built for production teams. Agent loops that self-correct, not self-report."
readmeQualityOk: true
url: "https://github.com/dwarvesf/dwarves-kit"
language: "Shell"
languages: ["Shell"]
languagePcts: [79]
topics: ["claude-code", "claude-code-hooks", "developer-tools", "spec-driven-development", "workflow"]
stars: 15
forks: 2
openIssues: 4
closedIssues: 2
watchers: 0
contributors: 8
recentReleases: 4
createdAt: "2026-03-29T16:20:55Z"
lastCommitAt: "2026-11-30T19:33:40Z"
lastReleaseAt: "2026-10-26T16:02:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 53
maintainers: ["tieubao"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed94b15a8ab50c4012b0adee641b84a81c1b840d3d15b86646d350b656d6f6e7/dwarvesf/dwarves-kit"
---

# devkit

devkit adds a spec-driven workflow to Claude Code: you set the goal and the gates, and agents build and fix inside them.
A read-only verifier decides when work is done, so no agent grades its own homework.
Safety is mechanical: bash hooks block a force push, a secret read, or (in an adopted repo) a ship with no proof, and a fix loop stops after two tries and asks you.

_Figure: one change moves through eight phases; two gates block, the rest advise, and each retro feeds the next think._

## Install

```
/plugin marketplace add dwarvesf/dwarves-kit
/plugin install kit@dwarves-marketplace
```

Open your repo and run `/kit:onboard`. It adopts the repo and picks modules, and it previews every write; a decline changes nothing.
Then run `/kit:start` at the top of each session. It reads where the repo stands and names the next command.

No Claude Code plugin system, or you use Codex? See [Install options and modules](https://github.com/dwarvesf/dwarves-kit/blob/HEAD/docs/reference/install.md) for the bash installer, the Codex adapter and the requirements.
