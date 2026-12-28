---
repo: "colopisalvatore/glasshopper"
name: "glasshopper"
description: "React dashboards for Home Assistant — native sidebar panels, five hooks, zero auth. (open-core, pre-1.0)"
readmeQualityOk: true
url: "https://github.com/colopisalvatore/glasshopper"
homepage: "https://glasshopper.dev"
language: "TypeScript"
languages: ["TypeScript", "CSS"]
languagePcts: [55, 29]
topics: ["custom-components", "dashboard", "hacs", "home-assistant", "home-automation", "react", "smart-home"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-05T17:46:51Z"
lastCommitAt: "2026-12-28T13:51:23Z"
lastReleaseAt: "2026-06-30T20:21:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 17
maintainers: ["colopisalvatore"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dfb37820f9e21c35e2d57a7d598506a9cf3238f2dbffd9fa41ef75549098839/colopisalvatore/glasshopper"
discussionCount: 0
---

# Glasshopper

**React dashboards for Home Assistant.** Native sidebar panels. Five hooks. No tokens, no CORS.

> Status: **0.x — pre-1.0**. APIs may change before 1.0.

Glasshopper is two things in one repo:

- A Home Assistant **custom integration** (`glasshopper`) that registers each React bundle you ship as a real HA sidebar panel — installable via HACS, configurable from the UI, no `panel_iframe` YAML needed.
- A **frontend scaffold** with five React hooks (`useEntity`, `useService`, `useHistory`, `useArea`, `useTheme`) that talk to HA over the same WebSocket the rest of the frontend uses. No tokens, no CORS, no extra auth — the panel iframe inherits HA's session.

Landing: [glasshopper.dev](https://glasshopper.dev) · Docs: [docs.glasshopper.dev](https://docs.glasshopper.dev)

## Install

The badge opens HACS with the repository **and the category already filled in** — no dropdown to pick. Then **Download**, restart Home Assistant, and add the integration:
