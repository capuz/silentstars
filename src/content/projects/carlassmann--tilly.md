---
repo: "carlassmann/tilly"
name: "tilly"
description: "Tilly is a relationship journal. An offline capable PWA that feels really good. It has an AI agent for maximum convenience."
readmeQualityOk: true
url: "https://github.com/carlassmann/tilly"
homepage: "https://tilly.social"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["ai", "astro", "jazz", "local-first", "personal-crm", "pwa", "react"]
stars: 68
forks: 9
openIssues: 6
closedIssues: 34
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2025-09-30T07:43:58Z"
lastCommitAt: "2026-12-26T20:36:26Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 86
undervaluedScore: 49
maintainers: ["carlassmann", "MatthiasLettl"]
openGraphImageUrl: "https://opengraph.githubassets.com/1601f776801632938eba4ab2b71a027b1bf2079287f20b90a803249b22815fc6/carlassmann/tilly"
---

# Tilly

Tilly is an open-source relationship journal that helps you stay connected with the people who matter most. Built as a React PWA with client-side sync, offline-first design, realtime collaboration, and optional agentic (and actually useful) AI assistance.

**Try it live:** [tilly.social](https://tilly.social)

## What Problem Does This Solve?

Your friend mentions their job interview. You care deeply. But weeks pass, and you realize you never asked how it went. Tilly gives relationships their own space - not buried in contacts, todos, or notes - so you remember what matters and reach out at the right time.

There are other apps already. Tilly is my take on simplicity and joy of use. And the AI assistant makes it easy to keep going.

## Quick Start

```bash
git clone https://github.com/ccssmnn/tilly.git
cd tilly
bun install
bunx jazz-run sync              # start local sync server (keep running)
bun scripts/setup.ts            # interactive setup (in another terminal)
bun dev
```

## Setup

The setup script (`bun scripts/setup.ts`) auto-generates most credentials and prompts for external services:

**Auto-generated:**
