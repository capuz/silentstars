---
repo: "ayxkaddd/Osint-ToolKit"
name: "Osint-ToolKit"
description: "A modern web interface for various OSINT tools and resources"
readmeQualityOk: true
url: "https://github.com/ayxkaddd/Osint-ToolKit"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [47, 44]
topics: ["breach", "fastapi", "osint", "osint-framework", "osint-tool", "osint-tools", "osint-toolset", "tailwindcss", "web"]
stars: 36
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-02-27T11:36:30Z"
lastCommitAt: "2026-11-30T12:36:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 52
maintainers: ["ayxkaddd"]
openGraphImageUrl: "https://opengraph.githubassets.com/524058d9da9054f318085c7074461ab5fd2604cda3d4b341862f25f5c52a8524/ayxkaddd/Osint-ToolKit"
---

# OSINT Toolkit

A self-hosted web workspace for OSINT investigations. Built with FastAPI and TailwindCSS: every lookup is saved into an investigation, identifiers found in results become one-click pivots into the other modules, and findings, notes and reports live in one place.

## Preview

## Features

### Investigations
- **Investigations**: every lookup is saved to the active investigation, follow-up lookups are grouped under the result they came from. Select several results to delete them, set their assessment, or move them to another investigation. Active, completed and archived cases have their own tabs; right-click an investigation or a result for its actions
- **Re-runs**: running the same lookup again shows what changed since last time - identifiers new and gone, changed fields, values added and removed
- **Pivots**: emails, phones, usernames, names, domains, IPs and Telegram IDs found in any result can be sent to the matching modules in one click.
