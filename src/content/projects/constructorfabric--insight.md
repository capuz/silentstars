---
repo: "constructorfabric/insight"
name: "insight"
description: "Constructor Insight defines roles and activities, connects to your systems through ready-to-use connectors (including AI tools), and measures productivity at individual, team, and organization levels. Drill from headline metrics down to source data."
readmeQualityOk: true
url: "https://github.com/constructorfabric/insight"
homepage: "https://www.constructorfabric.org"
language: "Rust"
languages: ["Rust", "Python", "TypeScript"]
languagePcts: [40, 31, 24]
topics: ["analytics", "analytics-engineering", "dashboards", "dwh", "git", "insight", "metrics"]
stars: 26
forks: 9
openIssues: 712
closedIssues: 1490
watchers: 1
contributors: 115
recentReleases: 3
createdAt: "2026-05-22T07:27:42Z"
lastCommitAt: "2026-12-24T12:08:12Z"
lastReleaseAt: "2026-11-10T17:35:05Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 93
undervaluedScore: 55
maintainers: ["cyberantonz", "dependabot[bot]", "aleksdotbar"]
openGraphImageUrl: "https://opengraph.githubassets.com/25d3b4dc1bf6a70ab4cef14ec6744250317fcd1f41cedfd4de4718c289c8893c/constructorfabric/insight"
---

# Insight

Open-source engineering intelligence platform. Insight connects to the systems a company already runs, links each person's accounts across those systems into one profile, and measures productivity for people, teams and the whole organization.

[Try it locally](#try-it-locally) · [Deploy](#deploy) · [What's in this repo](#whats-in-this-repo) · [Contributing](https://github.com/constructorfabric/insight/blob/HEAD/CONTRIBUTING.md)

## What it does

- Connects code hosts, task trackers, chat, email and meetings, wikis, support desks, CRM, HR directories, developer portals, test reports and AI tools through ready connectors in [`src/ingestion/connectors/`](https://github.com/constructorfabric/insight/blob/HEAD/src/ingestion/connectors/). Any other system can push its own records through the API.
- Resolves identities in the `identity-resolution` service, so one person's metrics join across sources.
- Builds metrics in ClickHouse with dbt, from raw source tables (bronze) through unified tables (silver) to metrics (gold).
- Serves them in a web app with dashboards, alerts and an AI assistant. Agents can query the same data over MCP.
