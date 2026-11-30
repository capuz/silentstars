---
repo: "GoGoButters/Graphiti_Awesome_Memory"
name: "Graphiti_Awesome_Memory"
description: "Full-stack Graphiti Memory Platform for your AI agents"
readmeQualityOk: true
url: "https://github.com/GoGoButters/Graphiti_Awesome_Memory"
language: "Python"
languages: ["Python"]
languagePcts: [80]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-11-27T15:53:20Z"
lastCommitAt: "2026-11-30T13:40:30Z"
status: "thriving"
tags: []
healthScore: 81
undervaluedScore: 61
maintainers: ["GoGoButters"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd4edd1b942a2ad3ed18304245cfe10fa587cf3b52d35df4196b1b1821da2a28/GoGoButters/Graphiti_Awesome_Memory"
---

# graphiti-memory

Self-hosted long-term memory for AI agents, built on [Graphiti](https://github.com/getzep/graphiti)
temporal knowledge graphs. One container serves the web UI, a REST API and an MCP endpoint;
Neo4j stores the graphs.

- **Profiles** — each memory is a profile with its own access key (`gm_…`). The same key works
  for MCP and REST; the key decides which memories a client can reach.
- **Child profiles** — a profile can have child memories (one level). A child's description says
  what belongs there; the parent's key reads all of them in one search, and the parent's writes
  are routed into the matching child by the server. A child's key reaches only the child. Give the
  parent key to your main assistant and child keys to specialised agents (coding, 3D, research…).
- **Temporal facts** — outdated facts are kept with their validity period; agents can ask for
  history ("how was it before", "why did it stop working").
- **Family layer** — entities of one family are linked (`SAME_AS`), so the parent's search follows
  them across memories, and a new fact in one memory outdates a contradicting fact in another for
  the parent's view.
