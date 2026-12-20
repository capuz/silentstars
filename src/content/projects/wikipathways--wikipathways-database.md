---
repo: "wikipathways/wikipathways-database"
name: "wikipathways-database"
description: "WikiPathways Database"
readmeQualityOk: true
url: "https://github.com/wikipathways/wikipathways-database"
homepage: "https://www.wikipathways.org"
language: "Shell"
languages: ["Shell", "Python", "JavaScript"]
languagePcts: [46, 22, 22]
topics: ["bioinformatics", "biology", "pathway-analysis", "pathway-enrichment-analysis", "wikipathways"]
stars: 19
forks: 26
openIssues: 17
closedIssues: 32
watchers: 11
contributors: 24
recentReleases: 0
createdAt: "2021-12-15T04:28:15Z"
lastCommitAt: "2026-12-20T14:58:11Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "fork_magnet"]
healthScore: 92
undervaluedScore: 71
maintainers: ["actions-user", "egonw", "AlexanderPico"]
openGraphImageUrl: "https://opengraph.githubassets.com/cab68d057a4f6549fad5e2317c42e17cbb5b464111d246f80ecd563e28c875a3/wikipathways/wikipathways-database"
---

# Welcome to the WikiPathways Database
This repository is the primary database for pathway content for the WikiPathways project, including the source for content at www.wikipathways.org.

## General Usage
Users may be directed here by edit links on the website (e.g., pencil icons). Changes made to the files here will be reflected on the website after a few minutes.

Technically, edits made using the pathway editor, PathVisio, also update the files here. However, most users do not need to worry about this.

If you want to make edits to a pathway at WikiPathways, DO NOT create pull requests directly for this repo WITHOUT first consulting senior editors. In the current transition phase, this is the temporary solution. Later on, when PathVisio is fully updated (summer 2026), use the PathVisio tool with the WikiPathways plugin to edit existing pathways and contribute new pathways.

## Development
Please use caution when commit directly to this repository. Various GitHub Action are triggered by new commits. Please review the workflows in the `.github/workflows` directory and ask other developers on Slack if uncertain before making changes.
