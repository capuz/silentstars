---
repo: "BetaNYC/nyc-charter-laws-rules"
name: "nyc-charter-laws-rules"
description: "MCP server for NYC Charter, Administrative Code, and Rules of the City of New York"
readmeQualityOk: true
url: "https://github.com/BetaNYC/nyc-charter-laws-rules"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [80]
stars: 10
forks: 1
openIssues: 9
closedIssues: 34
watchers: 0
contributors: 5
recentReleases: 7
createdAt: "2026-05-19T19:49:35Z"
lastCommitAt: "2026-12-10T15:55:19Z"
lastReleaseAt: "2026-11-09T20:45:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 95
undervaluedScore: 59
maintainers: ["noneck", "github-actions[bot]", "im-pch"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ce2d98cb56c00cef2752a9e47b3d955a446cbce328c5e3e00ad02464d80dab4/BetaNYC/nyc-charter-laws-rules"
fundingLinks: ["CUSTOM:https://www.beta.nyc/betabuilders"]
---

# nyc-charter-laws-rules

The single place to access, process, and query New York City's three primary legal documents:

- **The New York City Charter**
- **The New York City Administrative Code**
- **The Rules of the City of New York**

This repo includes:
- A **[MCP (Model Context Protocol)](https://modelcontextprotocol.io/) server** so AI assistants can query the documents directly
- **Scripts** to fetch and parse the latest bulk XML from American Legal Publishing
- A committed **JSON index** (`data/index/json/`) for machine use. The MCP server reads it, and it is the only data in the npm package.
- A committed **Markdown index** (`data/index/markdown/`) for human browsing — readable directly on GitHub. The server does not read it, and it is not in the npm package.
- A **site structure** (`data/structure/`) for the law website: each section's subdivisions, cross-reference targets, and chapter and title names, built with the index (see [Site structure](#site-structure-datastructure)). It is not in the npm package.
