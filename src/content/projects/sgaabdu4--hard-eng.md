---
repo: "sgaabdu4/hard-eng"
name: "hard-eng"
description: "A strict engineering workflow for Claude Code and Codex agents: plan, build, check, ship and learn"
readmeQualityOk: true
url: "https://github.com/sgaabdu4/hard-eng"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["agentic-workflow", "ai-agents", "codex", "engineering-workflow", "guardrails", "hard-eng"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 739
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-06-26T07:02:55Z"
lastCommitAt: "2026-12-26T23:41:53Z"
lastReleaseAt: "2026-12-26T21:49:31Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 62
maintainers: ["sgaabdu4"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1281036141/55c148fd-d759-473e-8700-6d333c889f51"
---

```mermaid
flowchart LR
  Y(["You say<br>what you want"]) --> A["An agent<br>writes<br>the code"] --> H{{"<b>Hard Eng</b><br>checks it"}}
  H -- "wrong: what, where,<br>and the next step" --> A
  H -- "every check passed" --> M(["Merged"]) ~~~ room["room for buttons"]
  classDef room fill:none,stroke:none,color:transparent
  class room room
  classDef a fill:#e7edf2,stroke:#4b6477,color:#14212b
  classDef h fill:#0f6478,stroke:#082f3a,color:#ffffff
  classDef m fill:#dcf1dd,stroke:#3f7d3a,color:#14330f
  class Y,A a
  class H h
  class M m
```

| **35** | **0** | **2 seconds** | **300** |
| :---: | :---: | :---: | :---: |
| kinds of checks, from leaked passwords to slow database calls | times it stopped good work, in 36 trial runs of correct work | to check a small edit in a real web app, each time the agent stops | words are all that an agent must read at its start |

[Why](#why) · [Example](#example) · [Checks](#checks) · [Stacks and tools](#stacks-and-tools) · [How a change travels](#how-a-change-travels) · [Hard problems](#hard-problems) · [Architecture](#architecture) · [Learning](#learning) · [Start](#start)

---
