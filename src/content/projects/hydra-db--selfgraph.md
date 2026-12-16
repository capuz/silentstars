---
repo: "hydra-db/selfgraph"
name: "selfgraph"
description: "Build and query versioned knowledge graphs for AI agents, with any graph database."
readmeQualityOk: true
url: "https://github.com/hydra-db/selfgraph"
homepage: "https://github.com/hydra-db/selfgraph"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [50, 50]
topics: ["agent", "graphs", "knowledge-graph", "ontology", "knowledge-graphs", "knowledge-management"]
stars: 382
forks: 122
openIssues: 61
closedIssues: 765
watchers: 2
contributors: 70
recentReleases: 10
createdAt: "2026-11-04T05:07:01Z"
lastCommitAt: "2026-12-16T09:09:21Z"
lastReleaseAt: "2026-11-14T18:18:08Z"
status: "newborn"
tags: ["needs_contributors", "release_machine"]
healthScore: 98
undervaluedScore: 33
maintainers: ["arrry-hydraDB", "adityamishra-hydradb", "Vedant817"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1445185933/3b7af3b0-37d4-48b2-b43d-dc71ccb9ec44"
discussionCount: 3
---

One SDK for graphs and ontologies, over any graph database, in Python and TypeScript.

## Before you start

You need Python 3.10 or newer (`python3 --version`). TypeScript needs Node 20 or newer; see [typescript/README.md](https://github.com/hydra-db/selfgraph/blob/main/typescript/README.md).
Install into an isolated environment, not the system Python. On Ubuntu and Debian, a bare `pip install` fails with `externally-managed-environment` (PEP 668).

## Use as memory for your coding agent

Install the command with [uv](https://docs.astral.sh/uv/) or [pipx](https://pipx.pypa.io/), which give it its own environment and put `selfgraph` on your `PATH`, so the agent can start the server:

```bash
uv tool install "selfgraph[mcp]"   # or: pipx install "selfgraph[mcp]"
selfgraph install                  # or name agents: selfgraph install claude cursor codex
```

The graph lives in a local HydraDB node per project, which SelfGraph starts with HydraDB's `graph-node` or Docker (without either, install picks embedded SQLite). Upgrading from 0.3? See [Upgrading from 0.3](#upgrading-from-03).
