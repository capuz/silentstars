---
repo: "rdlabo-dev/agent-inside"
name: "agent-inside"
description: "Define tools once for AI chat and MCP servers. Share permissions, preview changes, and require approval before execution."
readmeQualityOk: true
url: "https://github.com/rdlabo-dev/agent-inside"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [50, 39]
stars: 342
forks: 71
openIssues: 0
closedIssues: 15
watchers: 9
contributors: 5
recentReleases: 2
createdAt: "2018-08-22T06:45:46Z"
lastCommitAt: "2026-12-17T05:26:09Z"
lastReleaseAt: "2026-12-17T00:25:33Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 100
undervaluedScore: 41
maintainers: ["rdlabo"]
openGraphImageUrl: "https://opengraph.githubassets.com/99e10cfe8c946e952d0a2d92ca08f020afa9407fc9c6945b0c8e5cc34065c117/rdlabo-dev/agent-inside"
fundingLinks: ["GITHUB:https://github.com/rdlabo"]
---

# Agent Inside

**Define tools once for your in-app AI assistant and MCP server.**

Your app already has business logic and permissions. Adding AI shouldn't
mean defining them twice.

Build in-app chat with TypeScript or Python. The TypeScript SDK can
also serve the same tools over MCP.

## From questions to actions

A guest has a booking for two. Their external assistant has read-only access.
The guest requests and confirms changes in the app.

| Guest request | What happens |
| --- | --- |
| “What’s my current total?” | The booking service reports ¥11,500 for two. |
| “What would four cost?” | The external assistant quotes ¥19,500. The booking stays at two. |
| “Put three on the form.” | The app drafts a change to three guests. Nothing is saved. |
| “Change my booking to three.” | The app shows the change for approval. Two guests → three, ¥11,500 → ¥15,500. |
| Confirm | The agent rechecks the preview. If the terms changed, the app asks again. Otherwise the booking service checks the version and saves the change. |
