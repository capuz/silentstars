---
repo: "erfan-alk82/AgentForge"
name: "AgentForge"
description: "Open-source Local-First Multi-Agent AI Orchestration Platform"
readmeQualityOk: true
url: "https://github.com/erfan-alk82/AgentForge"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [70, 22]
stars: 7
forks: 5
openIssues: 2
closedIssues: 67
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-12-05T08:52:08Z"
lastCommitAt: "2026-12-28T13:36:00Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 64
maintainers: ["erfan-alk82", "solish82", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/617ad9432cf5c006a73297b34ac018eeaa597a6a6ecd918e466d231f38211ca5/erfan-alk82/AgentForge"
---

# AgentForge

**An open-source, local-first platform for building and orchestrating AI agent teams.**

  Built with Rust, Python, and React.

---

AgentForge is designed to coordinate multiple AI agents, model providers, tools, and workflows through one extensible system. It prioritizes local execution while allowing optional cloud providers.

> **Project status:** v0.1 preview, under active development. [What works today](#what-works-today-v01-preview) is listed below; roadmap items are planned unless marked done. Do not treat it as production-ready yet.

## Goals

- Coordinate specialized agents through explicit, observable workflows.
- Support local models (starting with Ollama) and optional hosted model providers.
- Route tasks to models according to capability, availability, latency, and configured cost limits.
- Keep provider, orchestration, tools, and user interface independently replaceable.
- Require explicit approval for sensitive actions.
- Make the project approachable for contributors and usable across Windows, Linux, and macOS where dependencies permit.
