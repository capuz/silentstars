---
repo: "ChanMeng666/archlang"
name: "archlang"
description: "Floor plans as code. Your AI writes ArchLang; the compiler draws a precise, dimensioned plan (SVG, DXF, PDF) and tells it what's wrong. Open source, MIT."
readmeQualityOk: true
url: "https://github.com/ChanMeng666/archlang"
homepage: "https://archlang.uk/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["ai-agents", "architecture", "cad", "cli", "compiler", "diagrams-as-code", "domain-specific-language", "dsl", "dxf", "floor-plan"]
stars: 470
forks: 45
openIssues: 2
closedIssues: 121
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-06-24T14:26:42Z"
lastCommitAt: "2026-12-26T23:35:43Z"
lastReleaseAt: "2026-06-30T04:39:25Z"
status: "thriving"
tags: ["funded"]
healthScore: 100
undervaluedScore: 27
maintainers: ["claude", "github-actions[bot]", "ChanMeng666"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1279269879/48259436-14f2-45e4-925f-48558e0ac510"
fundingLinks: ["GITHUB:https://github.com/ChanMeng666", "BUY_ME_A_COFFEE:https://buymeacoffee.com/chanmeng66u"]
discussionCount: 8
---

# Floor plans as code.

ArchLang is an open-source (MIT) DSL for floor plans that compiles `.arch` source to SVG/DXF/PDF with linting and geometric validation — diffable, reproducible, and LLM-writable.

## Try it

Just looking? [Open the playground](https://playground.archlang.uk) — no install.

**Your coding agent:** paste this prompt.

```text
1. Run: npx -y skills add ChanMeng666/archlang --yes
2. Run: npx -y @chanmeng666/archlang spec   (read it before writing anything)
3. Write my floor plan as plan.arch from this brief: <describe rooms, areas, adjacencies>
4. Run: npx -y @chanmeng666/archlang compile plan.arch -o plan.svg --json
   then describe plan.arch --json, validate plan.arch --strict --json (same prefix); fix, recompile
5. Run: npx -y @chanmeng666/archlang finish plan.arch, then compile again to export.
Starting from a photo or PDF? Read https://archlang.uk/from-an-image. To change one room without moving the others, use `impact --lock` (https://archlang.uk/edit-one-room).
```
