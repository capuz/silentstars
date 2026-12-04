---
repo: "egdev6/egdev-design-system"
name: "egdev-design-system"
description: "EGDEV design system: design tokens, React components on Radix UI, web effects, an offline MCP server and the egdev-ds CLI, shipped as local tarballs."
readmeQualityOk: true
url: "https://github.com/egdev6/egdev-design-system"
homepage: "https://egdev6.github.io/egdev-design-system/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [60, 37]
topics: ["cli", "design-system", "design-tokens", "mcp", "radix-ui", "react", "storybook", "tailwindcss", "typescript"]
stars: 8
forks: 1
openIssues: 7
closedIssues: 298
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-07T19:10:17Z"
lastCommitAt: "2026-12-04T19:54:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["egdev6"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1409258612/778f002d-491a-40a2-82f0-360cb9299913"
---

# egdev-design-system

EGDEV Foundation in code: the design system shared by egdev.es and every egdev tool (Mando, Cadencia, egdev-live, Criterio, media-tool and Quorb).

## What is it

A pnpm monorepo with five packages: design tokens, React components built on [Radix UI](https://www.radix-ui.com/), a generated design-system description, an offline MCP server over that description, and `egdev-ds`, the CLI that installs, upgrades and checks the design system in a consumer app. Products receive it as versioned local tarballs, without a registry.

- **Foundation:** React + Radix UI for behavior, token-backed CSS for appearance.
- **Design:** decided in Claude Design (the *EGDEV Foundation* artifact) and handed over here.
- **Methodology:** atomic design with primitives, inherited from the [Stack & Flow Design System](https://github.com/Stack-and-Flow/design-system).
