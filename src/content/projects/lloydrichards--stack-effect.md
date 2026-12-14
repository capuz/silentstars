---
repo: "lloydrichards/stack-effect"
name: "stack-effect"
description: "Scaffold Effect applications with community-aligned conventions and composable modules."
readmeQualityOk: true
url: "https://github.com/lloydrichards/stack-effect"
homepage: "https://stack-effect.lloydrichards.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["cli", "effect-ts", "scaffold", "typescript"]
stars: 43
forks: 4
openIssues: 9
closedIssues: 179
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2026-04-20T14:43:07Z"
lastCommitAt: "2026-12-14T10:07:03Z"
lastReleaseAt: "2026-07-07T15:30:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 45
maintainers: ["lloydrichards", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1216077623/d81ff375-5730-49c3-8108-08676a6fc22e"
---

# stack-effect

Scaffolding CLI for full-stack TypeScript apps built on Effect.

Using a coding agent? Start with the [agent guide](https://stack-effect.lloydrichards.dev/use-with-coding-agents.md) for structured discovery and planning. The [documentation index](https://stack-effect.lloydrichards.dev/llms.txt) links the Markdown reference pages.

## Quick Start

```bash
bunx stack-effect@latest init my-app
# or with npx
npx stack-effect init my-app
```

Then add targets and modules to your project:

```bash
# Interactive mode — guided prompts
bunx stack-effect@latest add

# Non-interactive — specify what you need
bunx stack-effect@latest add --target server/api:server-http-api --yes
```

## What You Get

A structured Effect-first monorepo:
