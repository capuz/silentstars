---
repo: "provasign/prism"
name: "prism"
description: "Semantic change intelligence for coding agents — complete impact sets, edit-ready context, and diff verification. Local CLI, MCP, and Go API."
readmeQualityOk: true
url: "https://github.com/provasign/prism"
homepage: "https://provasign.dev/prism/"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["ai-agents", "golang", "mcp", "tokens", "call-graph", "cli"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-02T00:53:07Z"
lastCommitAt: "2026-11-30T15:21:29Z"
lastReleaseAt: "2026-06-07T14:49:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 48
maintainers: ["tabladrum"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0edcbfe80172124c7f5a160413f3a07331ab9ab31b73ba7a98099ca58c50cb9/provasign/prism"
---

# Prism

**Semantic change intelligence for coding agents.** Prism turns indexed repository structure into task-shaped answers: potential change-impact sites, source context, and a review of an agent-authored diff.

Prism embeds the [Grove](https://github.com/provasign/grove) code graph. It runs locally as one binary, exposes CLI and MCP interfaces, and requires no hosted service or API token. For organizations, the optional **link server**, which you host, extends every answer across all your repositories.

## Link server: change impact across your whole organization

A change to a shared library reaches services you don't have checked out. The link server closes that gap:
