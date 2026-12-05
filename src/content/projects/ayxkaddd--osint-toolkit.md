---
repo: "ayxkaddd/Osint-ToolKit"
name: "Osint-ToolKit"
description: "A modern web interface for various OSINT tools and resources"
readmeQualityOk: true
url: "https://github.com/ayxkaddd/Osint-ToolKit"
homepage: "https://ismokeweed.zip/Osint-ToolKit-demo"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [50, 42]
topics: ["breach", "fastapi", "osint", "osint-framework", "osint-tool", "osint-tools", "osint-toolset", "tailwindcss", "web"]
stars: 38
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-02-27T11:36:30Z"
lastCommitAt: "2026-12-05T19:35:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 55
maintainers: ["ayxkaddd"]
openGraphImageUrl: "https://opengraph.githubassets.com/43b63e08f0c8669dc968f61a934deb3210b016378555f407c8668cfe8b9a3d9c/ayxkaddd/Osint-ToolKit"
---

# OSINT Toolkit

A self-hosted web workspace for OSINT investigations. Built with FastAPI and TailwindCSS: every lookup is saved into an investigation, identifiers found in results become one-click pivots into the other modules, and findings, notes and reports live in one place.

## Preview

## Features

### Investigations
- **Investigations**: every lookup is saved to the active investigation, follow-up lookups are grouped under the result they came from. Select several results to delete them, set their assessment, or move them to another investigation. Active, completed and archived cases have their own tabs; right-click an investigation or a result for its actions. A deleted investigation stays under **Recently deleted** for 30 days, and a case exported as a .zip can be imported again (with its files, the marks on its identifiers and its graph)
- **Re-runs**: running the same lookup again shows what changed since last time - identifiers new and gone, changed fields, values added and removed
- **Pivots**: emails, phones, usernames, names, domains, IPs and Telegram IDs found in any result can be sent to the matching modules in one click.
