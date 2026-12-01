---
repo: "Belluxx/sharp-search"
name: "sharp-search"
description: "Search MCP that passes bot checks. No browser, no API keys."
readmeQualityOk: true
url: "https://github.com/Belluxx/sharp-search"
language: "Python"
languages: ["Python"]
languagePcts: [85]
stars: 21
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-25T18:10:26Z"
lastCommitAt: "2026-12-01T11:59:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 23
maintainers: ["Belluxx"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1472170333/c4d7e48b-766a-4194-8aa9-f4517a717b9d"
---

A minimal, fast and light MCP server that:

- Searches the web and fetches pages
- Passes bot checks
- Needs no browser and no API keys

## Comparison

| Server | Pages fetched | Search hits | Median fetch | Median search | Peak memory | Image | Tool definitions |
|---|--:|--:|--:|--:|--:|--:|--:|
| Exa <sub>hosted</sub> | 44/64 (69%) | 29/30 | 0.52 s | 0.70 s | – | – | 2,430 (2 tools) |
| **sharp-search** | **42/64 (66%)** | **30/30** | **0.95 s** | **0.92 s** | **235 MB** | **376 MB** | **974 (2 tools)** |
| Scrapling stealth <sub>headless browser</sub> | 31/64 (48%) | – | 6.68 s | – | 1,226 MB | 1,583 MB | 49,861 (17 tools) |
| mcp-searxng <sub>with FlareSolverr, headless browser</sub> | 24/64 (38%) | 29/30 | 2.42 s | 0.42 s | 1,243 MB | 1,218 MB | 7,602 (4 tools) |
| Scrapling HTTP | 21/64 (33%) | – | 0.34 s | – | 240 MB | 1,583 MB | 49,861 (17 tools) |
| wigolo <sub>headless browser</sub> | 20/64 (31%) | 7/30 | 3.67 s | 2.82 s | 2,682 MB | 2,242 MB | 36,043 (10 tools) |
| DuckDuckGo MCP | 15/64 (23%) | 0/30 | 0.22 s | 1.10 s | 94 MB | 193 MB | 3,161 (2 tools) |
| Fetch MCP | 10/64 (16%) | – | 0.48 s | – | 94 MB | 295 MB | 1,161 (1 tool) |
