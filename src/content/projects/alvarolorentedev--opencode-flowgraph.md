---
repo: "alvarolorentedev/opencode-flowgraph"
name: "opencode-flowgraph"
description: "Open-source AI agent orchestration for OpenCode and Codex. Automate development, code reviews and human approvals with reusable YAML workflows, live graphs and durable execution."
readmeQualityOk: true
url: "https://github.com/alvarolorentedev/opencode-flowgraph"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["agent-orchestration", "agentic-ai", "agentic-coding", "agentic-development", "ai-agents", "ai-coding", "code-review", "codex", "codex-plugin", "coding-agents"]
stars: 5
forks: 3
openIssues: 5
closedIssues: 14
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-01T16:17:01Z"
lastCommitAt: "2026-12-15T09:54:23Z"
lastReleaseAt: "2026-11-03T10:41:08Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 69
maintainers: ["alvarolorentedev"]
openGraphImageUrl: "https://opengraph.githubassets.com/304ec642659c3e0b87c079328f2606debbbb8478104bf9771d0a45b85695dbb2/alvarolorentedev/opencode-flowgraph"
---

Open-source AI agent workflow orchestration for <strong>OpenCode</strong> and <strong>Codex</strong>.

Turn your AI coding agents into a coordinated development team. Define your process once, let agents implement and review each other's work, and step in when a human decision is needed.

## Build. Review. Improve. Repeat.

```mermaid
flowchart LR
    A[Implement] --> B[Review]
    B -->|Changes requested| A
    B -->|Approved| C[Human decision]
    C -->|Approved| D[Complete]
    C -->|Rejected| A
```

*Example workflow: review and rework until approved.*

- **Repeatable development:** version-control your multi-agent workflows in YAML.
- **Automated review loops:** route findings back to the developer, or run quality and security reviews in parallel.
- **Visual progress:** see active agents, completed steps and blockers.
- **Human control:** introduce decision gates, pause, resume or cancel.
- **Durable execution:** checkpoint progress and block uncertain work rather than silently repeating it.

Your agents. Your models. Your development process. No hosted workflow backend.

## Get started

### OpenCode

**1. Install FlowGraph**
