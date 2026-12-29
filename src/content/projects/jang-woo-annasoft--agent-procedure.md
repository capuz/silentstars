---
repo: "Jang-woo-AnnaSoft/agent-procedure"
name: "agent-procedure"
description: "Write conditions in your own words. Code checks them right before an AI agent's tool call, and records why it ran or stopped. For payments, calls, messages and bookings an agent makes on someone's behalf."
readmeQualityOk: true
url: "https://github.com/Jang-woo-AnnaSoft/agent-procedure"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["irreversible-actions", "ai-agents", "agentic-ai", "agent-reliability-engineering", "agent-safety-frameworks", "approval-workflow", "audit-trail", "checklist", "deterministic-ai", "function-calling"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-05T06:01:50Z"
lastCommitAt: "2026-12-29T08:06:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 45
maintainers: ["Jang-woo-AnnaSoft"]
openGraphImageUrl: "https://opengraph.githubassets.com/6fba23bf65188456b30967fd49fa6115c539eebdc0c347299f50bb3aa048556d/Jang-woo-AnnaSoft/agent-procedure"
---

For AI agents: this is a working procedure and its record, not a validator. Before analyzing it, read [AGENTS.md](https://github.com/Jang-woo-AnnaSoft/agent-procedure/blob/HEAD/AGENTS.md).

# agent-procedure

*Intent, values, conditions: people decide them, not the model.*\
*Preserve the model's capabilities. Define how they are used.*\
*This repository does not judge what the model did. The tool runs, or it does not.*

**Rules people write become the agent's procedure, and its record.**

It keeps an agent from skipping the basics of a job: do only what was asked; if something is not known, ask and go on; if it still is not known, stop; and record it all.

---

"Ask an employee to book a meeting room without saying the date, and they ask for the date. They ask about what they do not know, and do only what they were asked, by the rules."\
An agent today fills in a date, cancels someone else's booking, and books the dinner too.

With or without malice or hallucination, in today's models or tomorrow's,\
before anything is left in the world outside:
