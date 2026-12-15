---
repo: "F3-Nation/f3-nation"
name: "f3-nation"
description: "F3 Nation Monorepo"
readmeQualityOk: true
url: "https://github.com/F3-Nation/f3-nation"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [66, 26]
stars: 213
forks: 58
openIssues: 297
closedIssues: 631
watchers: 2
contributors: 54
recentReleases: 0
createdAt: "2025-09-11T12:29:20Z"
lastCommitAt: "2026-12-15T23:26:30Z"
lastReleaseAt: "2026-05-29T17:32:58Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 93
undervaluedScore: 40
maintainers: ["dnishiyama", "BigGillyStyle", "evanpetzoldt"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a1c6e2e4f51d87c99f6a61b1e0a8c680173e36639d811772b95f3ee336eb193/F3-Nation/f3-nation"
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
