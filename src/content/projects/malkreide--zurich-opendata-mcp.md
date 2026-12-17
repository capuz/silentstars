---
repo: "malkreide/zurich-opendata-mcp"
name: "zurich-opendata-mcp"
description: "MCP Server für Open Data der Stadt Zürich – 23 Tools für CKAN, Geodaten, Gemeinderat, Stadtratsbeschlüsse, Tourismus und Echtzeitdaten (Wetter, Luft, See, Parking, ÖV). 6 APIs, 5 Resources."
readmeQualityOk: true
url: "https://github.com/malkreide/zurich-opendata-mcp"
homepage: "https://www.stadt-zuerich.ch/de/politik-und-verwaltung/statistik-und-daten/open-government-data/anwendungen/anwendungen-2026/ckan-mcp-server.html"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ckan", "education", "geodata", "linked-data", "mcp", "model-context-protocol", "ogd", "open-data", "real-time-data", "smart-city"]
stars: 9
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-02-25T05:27:05Z"
lastCommitAt: "2026-12-17T05:28:34Z"
lastReleaseAt: "2026-12-15T04:18:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 74
undervaluedScore: 64
maintainers: ["malkreide", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/804b6d0aebc6950ce6f637980126e4d0b7bf5723c619c928addb95e681d0ae96/malkreide/zurich-opendata-mcp"
---

> 🇨🇭 **Part of the [Swiss Public Data MCP Portfolio](https://github.com/malkreide)**

# 🏙️ Zurich Open Data MCP Server

🌐 **English** | **[Deutsch](https://github.com/malkreide/zurich-opendata-mcp/blob/HEAD/README.de.md)**

An MCP (Model Context Protocol) server providing AI-powered access to **Open Data from the City of Zurich, Switzerland**.

> Enables Claude, ChatGPT, and other MCP-compatible AI assistants to directly query around 700 datasets, geodata, parliamentary proceedings, council resolutions, tourism data, linked data, and real-time environmental and mobility information from the City of Zurich. **23 Tools (+3 deprecated aliases), 5 Resources, 6 APIs.**

### Demo

## ✨ Features

### CKAN Open Data (data.stadt-zuerich.ch)
- **`zurich_search_datasets`** – Full-text search with Solr syntax across around 700 datasets
- **`zurich_get_dataset`** – Complete metadata and download URLs for a dataset
- **`zurich_datastore_query`** – Query tabular data directly (filters, sorting)
- **`zurich_datastore_sql`** – SQL queries on the DataStore
- **`zurich_list_categories`** – Browse 19 thematic categories
- **`zurich_list_tags`** – Tag-based thematic search
