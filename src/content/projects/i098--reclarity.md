---
repo: "i098/ReClarity"
name: "ReClarity"
description: "Anti-BLA toolkit: scan, clean and check BLA-hardened builds (decoys, traps, budget exhaustion) so REA can analyze them"
readmeQualityOk: true
url: "https://github.com/i098/ReClarity"
homepage: "https://github.com/i098/ReClarity/blob/main/docs/index.md"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["agent-skill", "anti-bla", "bla", "bun", "rea", "reverse-engineering", "ai-agents", "deobfuscation"]
stars: 24
forks: 4
openIssues: 0
closedIssues: 124
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-07T22:34:33Z"
lastCommitAt: "2026-12-29T22:50:12Z"
lastReleaseAt: "2026-12-08T02:45:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 54
maintainers: ["i098", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/16f8bd98c191733cfeb3cbae47ce85b40be8c13368116a21e47514d735d894a7/i098/ReClarity"
---

# ReClarity: anti-BLA toolkit for REA

[English](https://github.com/i098/ReClarity/blob/HEAD/README.md) | [العربية](https://github.com/i098/ReClarity/blob/HEAD/README.ar.md) | [中文](https://github.com/i098/ReClarity/blob/HEAD/README.zh.md) | [Français](https://github.com/i098/ReClarity/blob/HEAD/README.fr.md) | [Русский](https://github.com/i098/ReClarity/blob/HEAD/README.ru.md) | [Español](https://github.com/i098/ReClarity/blob/HEAD/README.es.md)

ReClarity is an **anti-BLA** toolkit. [BLA](https://github.com/qybaihe/bla) (Blind LLM Agents) hardens a build with decoy code, fixed-limit floods and clean-looking shadow logic so that the AI reverse-engineering agent [REA](https://github.com/morluto/rea) fails. BLA must keep program behavior the same, so ReClarity cleans the BLA decoys from a copy and checks the copy by running it before REA reads it.

**Agents:** follow [setup.md](https://github.com/i098/ReClarity/blob/HEAD/setup.md) for exact setup steps from a clean machine.

## Install

Run steps 2 to 4 from your project root.

1. **Prerequisites.** Install [Bun](https://bun.sh), then install [REA](https://github.com/morluto/rea):
