---
repo: "NVIDIA/Nomos"
name: "Nomos"
description: "Stops AI agents from taking unwanted or overeager actions. Nomos reviews each proposed action against the agent's own context (its permissions, task, justification, blast radius and signed receipts of what it has observed) using OPA policy and an LLM council. Approved actions get a signed, single-use Writ; the executor runs exactly that."
readmeQualityOk: true
url: "https://github.com/NVIDIA/Nomos"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 35
forks: 8
openIssues: 9
closedIssues: 8
watchers: 0
contributors: 16
recentReleases: 1
createdAt: "2026-05-22T17:06:44Z"
lastCommitAt: "2026-12-11T19:58:12Z"
lastReleaseAt: "2026-10-14T19:31:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 40
maintainers: ["drobison00", "dependabot[bot]", "hsin-c"]
openGraphImageUrl: "https://opengraph.githubassets.com/7cbcb84029e54f8c91fad9f53051f34b2b3704022471fb19547dceb69dffa84f/NVIDIA/Nomos"
---

# Nomos

**Stop agents from doing more than they should.** Nomos reviews each action an
agent proposes against that agent's own context: who it is and what it may
touch, the task it is working on, why it says it needs this step, what it
expects the step to change, and signed receipts of what it has already observed.
An action that is unwanted, overeager or unsupported by evidence is denied, with
guidance the agent can act on. An approved action receives a signed, single-use
**Writ of Execution**, and the executor that holds your tools' credentials runs
exactly what the Writ says and signs a receipt of what happened.

Keep your agent, its framework and its model. Nomos sits between the agent and
the tools it should not use unchecked.

**[Get started](https://github.com/NVIDIA/Nomos/blob/HEAD/docs/getting-started.md)** ·
**[Integrate your agent](https://github.com/NVIDIA/Nomos/blob/HEAD/docs/integrate-your-agent.md)** ·
**[How it works](https://github.com/NVIDIA/Nomos/blob/HEAD/docs/architecture.md)** ·
**[All documentation](https://github.com/NVIDIA/Nomos/blob/HEAD/docs/index.md)**
