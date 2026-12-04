---
repo: "kevwillow/newton-senior-engineer"
name: "newton-senior-engineer"
description: "Agent skill + MCP server that safely audits and changes OpenWrt routers, plus Active Directory: you approve each change, and the undo is armed on the device before it writes."
readmeQualityOk: true
url: "https://github.com/kevwillow/newton-senior-engineer"
homepage: "https://gurutechnology.services/newton-engineer/"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-11-07T21:45:35Z"
lastCommitAt: "2026-12-04T20:28:34Z"
lastReleaseAt: "2026-12-04T15:05:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 44
maintainers: ["kevwillow"]
openGraphImageUrl: "https://opengraph.githubassets.com/c82d7dc248e5a69f9eaa7c1be785a2861b856163f563c9fe9f640925f9260458/kevwillow/newton-senior-engineer"
---

# Newton

**Change a router. Prove it. Roll back if it broke.**

Newton lets an AI agent such as Claude Code check and change your OpenWrt router, and your Active Directory domain,
with a safety net: the agent plans the change, you approve it, the undo is armed on the device before Newton writes
(an Active Directory unlock, which has nothing to put back, is the one exception), and the change is kept only after
fresh checks pass. It is an agent skill plus an MCP server (`newton-mcp`), so any
MCP client can use it. The section below says which mode each part holds in.

Newton is made by Kev at **[Guru Technology Services](https://gurutechnology.services)**: IT, networks and AI for
home offices and small businesses in Maryland.

**Install:** paste this into Claude Code on the Linux machine that will manage your router ([Get started](#get-started) has the details):

```text
Install Newton from https://github.com/kevwillow/newton-senior-engineer and follow SETUP.md there.
```
