---
repo: "BraaMohammed/bricks"
name: "bricks"
description: "Bricks is the open-source Clay.com alternative for lead enrichment, cold email and outreach automation, running entirely on your own machine. No credits, no subscriptions, no data leaving your computer."
readmeQualityOk: true
url: "https://github.com/BraaMohammed/bricks"
homepage: "https://usebricks.xyz"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["b2b", "clay", "sales", "ai-agents", "browser-automation", "cold-outreach", "data-enrichment", "lead-generation", "local-first", "open-source"]
stars: 99
forks: 19
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-21T13:45:09Z"
lastCommitAt: "2026-12-24T12:36:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 36
maintainers: ["BraaMohammed"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7abc94d3468c470ce86a4aac3beee6211b0fc001e5019b27e8b36e5531efa08/BraaMohammed/bricks"
---

# Bricks 🧱

> Bricks is the open-source Clay.com alternative for lead enrichment, cold email and outreach automation, running entirely on your own machine. No credits, no subscriptions, no data leaving your computer.

https://github.com/user-attachments/assets/f6c35e6b-27b9-49b7-8903-c6c340203fb7

Most data enrichment platforms charge $200–400/month in base fees, then charge again per enrichment run in their own credit system. You also hand over your entire lead list to a cloud server just to run what is essentially a web search and an AI call.

Bricks runs the same workflows — web scraping, AI agents, browser automation, data synthesis — entirely on your own machine, using your own API keys at wholesale prices. Or run local models via Ollama for $0.

---

## What It Does

### Autonomous Web Research Agent
Give a column an instruction: *"Find this company's most recent funding round and who led it."*

Bricks spins up a search agent that creates queries, hits the `/api/search` and `/api/reader` backend endpoints, reads the parsed markdown of the pages, and writes the answer directly into your cell. It keeps searching until it finds something concrete.
