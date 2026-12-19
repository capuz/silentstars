---
repo: "alokemajumder/Wazuh-Autopilot"
name: "Wazuh-Autopilot"
description: "Agentic SOC for Wazuh built on Strands Agents: a 13-agent swarm with 37 Wazuh-verified skills triages, investigates and plans response through the Wazuh MCP Server. Policy-gated autonomy, approvals, RBAC, audit, tracing and evals. Docker or pip install wazuh-autopilot. Bedrock, Anthropic, NVIDIA NIM, vLLM, LiteLLM or air-gapped Ollama."
readmeQualityOk: true
url: "https://github.com/alokemajumder/Wazuh-Autopilot"
homepage: "https://pypi.org/project/wazuh-autopilot/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [59, 40]
topics: ["agentic-ai", "mcp", "security-automation", "siem", "soc", "wazuh", "ollama", "ai-agents", "cybersecurity", "human-in-the-loop"]
stars: 72
forks: 19
openIssues: 5
closedIssues: 26
watchers: 2
contributors: 3
recentReleases: 7
createdAt: "2026-02-13T11:03:22Z"
lastCommitAt: "2026-12-19T16:36:57Z"
lastReleaseAt: "2026-12-19T16:46:37Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 41
maintainers: ["alokemajumder", "musaaak"]
openGraphImageUrl: "https://opengraph.githubassets.com/54e87b79595acca4255e62936b9bb0f897172e4dd12987af01abe083328657b2/alokemajumder/Wazuh-Autopilot"
discussionCount: 5
---

---

Wazuh Autopilot is a self-hosted platform that works your Wazuh alerts with a swarm of [Strands](https://strandsagents.com) agents. They reach Wazuh only through the [Wazuh MCP Server](https://github.com/alokemajumder/Wazuh-MCP-Server) (v5.2.x, 56 tools). Alerts become incidents. Agents triage, correlate, investigate, enrich and plan the response, and every containment step goes through an autonomy policy you control, from "observe only" to "fully autonomous for low-risk actions". Everything runs in one container plus Postgres and ships with a web console.

**⚡ Minutes, not hours** &nbsp;·&nbsp; **🤖 13 agents / 37 skills** &nbsp;·&nbsp; **🧭 NIST · MITRE · CIS · ISO · PCI** &nbsp;·&nbsp; **✅ Policy-gated response** &nbsp;·&nbsp; **🔭 Full tracing** &nbsp;·&nbsp; **🔒 Air-gap ready**

## Quick start

```bash
git clone https://github.com/alokemajumder/Wazuh-Autopilot.git && cd Wazuh-Autopilot
docker compose -f docker-compose.yml -f docker-compose.demo.yml up -d --build
open http://localhost:8480     # admin@autopilot.local / Autopilot!2026
```

Or with pip, no Docker or clone needed (Python 3.11+):
