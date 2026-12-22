---
repo: "sanity-io/cli"
name: "cli"
description: "Sanity command line tool (CLI)"
readmeQualityOk: true
url: "https://github.com/sanity-io/cli"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 11
forks: 8
openIssues: 29
closedIssues: 32
watchers: 9
contributors: 82
recentReleases: 0
createdAt: "2025-01-14T17:58:44Z"
lastCommitAt: "2026-12-22T20:12:51Z"
lastReleaseAt: "2025-12-24T15:33:51Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 89
undervaluedScore: 68
maintainers: ["shapirodaniel", "renovate[bot]", "squiggler-app[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/156ee35cc67d6b02b693cdc3a2215d0b597d095f6ad4f9cb195bbc57edb13f55/sanity-io/cli"
---

# Sanity CLI

## About This Repository

This repository contains the Sanity CLI, built with the [oclif framework](https://oclif.io).

The CLI provides:

- Project initialization and management
- Dataset operations and backups
- Schema deployment and validation
- Development server and deployment tools
- GraphQL API management

For the Sanity Studio and related tools, see the [sanity monorepo](https://github.com/sanity-io/sanity).

## Technical implementation

We're trying out oclif as the CLI framework. It implements a lot of common CLI patterns, and means we can reuse a lot of the existing code.

New commands can be added by cd'ing into `packages/@sanity/cli` and running `npx oclif generate command <command-name>`. This will create a new command in the `src/commands` folder. You can also just copy one of the existing commands - they have some minor improvements to TypeScript.

You _may_ have to run `pnpm build:cli` (`pnpm watch:cli` is also available) to build the CLI after adding a new command.
