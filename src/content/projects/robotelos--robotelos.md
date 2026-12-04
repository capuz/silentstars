---
repo: "robotelos/robotelos"
name: "robotelos"
description: "Open source platform for agents that people talk to. Durable engine, self-hostable."
readmeQualityOk: true
url: "https://github.com/robotelos/robotelos"
homepage: "https://robotelos.dev"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [68, 21]
topics: ["agents", "ai-agents", "durable-execution", "golang", "kubernetes", "open-source", "postgresql", "self-hosted"]
stars: 5
forks: 1
openIssues: 46
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-02T15:49:06Z"
lastCommitAt: "2026-12-04T19:54:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 78
undervaluedScore: 48
maintainers: ["RobWin", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/69055fa253fb42ecc954b23b7170664330889b2abc8baa7ff0db48edbd158a68/robotelos/robotelos"
discussionCount: 0
---

# Robotelos

**Engineering purposeful autonomy.**

Robotelos is an open source **platform**, not an agent SDK or a library. At its core is a **durable engine** that executes agent definitions, the way a workflow engine executes workflow definitions. A definition describes what an agent can do and how it should behave: its capabilities, instructions, and tools. You deploy it, and the engine runs it. Nobody scripts the goals. When a person talks to the agent, the platform infers the goal from their messages, plans the tasks, and works toward it. Work survives failures and resumes instead of starting over.

**The current focus is conversational AI:** agents that people talk to through the interfaces they already use, with the platform keeping those conversations live and the work behind them recoverable.

The platform has two parts:

- The **Control Plane** manages accounts, agents, releases, fleets, and deployments.
- The **Data Plane** handles execution and conversations.
