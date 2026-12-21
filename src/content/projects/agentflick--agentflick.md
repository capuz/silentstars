---
repo: "AgentFlick/agentflick"
name: "agentflick"
description: "Network shield for AI agents running on Agent Substrate: a Relay, a Gate and a Sensor that limit data leaks without decrypting traffic."
readmeQualityOk: true
url: "https://github.com/AgentFlick/agentflick"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-18T13:09:28Z"
lastCommitAt: "2026-12-21T11:04:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 20
maintainers: ["KayraYavuz"]
openGraphImageUrl: "https://opengraph.githubassets.com/d86ef6758e4c09660606a195f947df3945b871ded9170c537399aa7e5f3174be/AgentFlick/agentflick"
---

# AgentFlick

AgentFlick is a network shield that limits data exfiltration by AI agents **without decrypting their TLS
traffic**. It sits on the agent's only way out to the network and decides from metadata alone (the target host
name, the 5-byte TLS record headers, byte counts and timing) whether a connection may open and whether it must be cut.

Website: <https://agentflick.dev> · Status: early (0.0.2).

Two ways to run it:

- **Agent Substrate:** AgentFlick is the egress gateway for every agent in a Kubernetes runtime
  ([details](#agent-substrate)).
- **Local, simple version:** one machine with Docker (`deploy/agentflick.sh`), or the Python library; see
  [docs/install.md](https://github.com/AgentFlick/agentflick/blob/HEAD/docs/install.md); website: <https://agentbyte.tech>. It has not been tested on routers.

## How it works

```
agent ──▶ Relay ──▶ target
            │
            ├─ Gate   (before a connection opens)
            └─ Sensor (while a connection is open)
```
