---
repo: "F3-Nation/f3-nation"
name: "f3-nation"
description: "F3 Nation Monorepo"
readmeQualityOk: true
url: "https://github.com/F3-Nation/f3-nation"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [66, 25]
stars: 215
forks: 73
openIssues: 334
closedIssues: 742
watchers: 2
contributors: 69
recentReleases: 0
createdAt: "2025-09-11T12:29:20Z"
lastCommitAt: "2026-12-28T14:31:33Z"
lastReleaseAt: "2026-05-29T17:32:58Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 93
undervaluedScore: 41
maintainers: ["michaeldpotter", "lunzen", "taterhead247"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c042cd233ebf79def92fd73062d767a65221114cd6cec6fb6659ce4153964de/F3-Nation/f3-nation"
discussionCount: 2
---

# F3 Nation - PNPM Turbo Monorepo

This is a monorepo that is built with PNPM workspaces and Turbo for managing multiple applications and shared packages.

## Monorepo Fundamentals

### Working with the Root Directory

The root directory contains configuration files that govern the entire monorepo:

- **`package.json`**: Root-level dependencies and scripts
- **`pnpm-workspace.yaml`**: Defines workspace packages (apps and packages directories)
- **`turbo.json`**: Turbo configuration for task orchestration, caching, and pipeline definitions
- **Root-level commands** affect all workspaces unless filtered

### Working with Application Directories

Each application in the `apps/` directory is a self-contained project:

- **Individual `package.json`**: Application-specific dependencies and scripts
- **Independent development**: Can be run separately from other apps
- **Shared code access**: Can import from shared packages in the monorepo
- **Port configuration**: Each app typically runs on its own port

### Using Filter Flags with PNPM Commands

PNPM provides powerful filtering capabilities to target specific workspaces:
