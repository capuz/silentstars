---
repo: "scaryrawr/scarypilot"
name: "scarypilot"
description: "Copilot CLI Plugin Marketplace"
readmeQualityOk: true
url: "https://github.com/scaryrawr/scarypilot"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [45, 34]
stars: 5
forks: 1
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-12T03:41:28Z"
lastCommitAt: "2026-12-16T02:08:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 74
maintainers: ["scaryrawr", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f1921dc8cf16d4c129884592ee28e096c91a0eb573696aa68f80dc6ba2ce22d/scaryrawr/scarypilot"
---

# ScaryPilot plugin marketplace

Plugins for GitHub Copilot, Codex, OpenCode, and Pi, including shared workflow
skills, native integrations, and local media helpers. Copilot and Codex read
their own marketplace entrypoint. Shared plugins use one skill tree and
separate native manifests, not two maintained copies. OpenCode and Pi have
separate npm-compatible packages in the Bun workspace.

## Quick Start

### Copilot

```sh
copilot plugin marketplace add scaryrawr/scarypilot
```

Use the `/plugin` command in copilot or install from the terminal:

```sh
copilot plugin install chrome-devtools@scarypilot
```

### Codex

```sh
codex plugin marketplace add scaryrawr/scarypilot
codex plugin add pstack@scarypilot
```

Codex publishes `pstack`, `anti-slop`, `better-init`, `digivolution`,
`omlx-media`, `screen-record`, `quality-gate`, `decide`, `autoresearch`, and `safari-mcp`. All share their
plugin roots with Copilot; skill-based plugins also share their skill content.
Codex's `decide` is Copilot's `omlx-decisions`; Codex's `autoresearch` is
Copilot's `copilot-autoresearch`. Native names remain compatible while each
pair has one maintained implementation.
