---
repo: "SammyBytes/Sam"
name: "Sam"
description: "Sam (.sb) — a DSL for orchestrating AI agents and automation workflows."
readmeQualityOk: true
url: "https://github.com/SammyBytes/Sam"
homepage: "https://sammybytes.github.io/Sam/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["bun", "dsl", "dsl-syntax", "inteligencia-artificial", "lenguage", "sam", "typescript", "unix-philosophy"]
stars: 9
forks: 0
openIssues: 11
closedIssues: 20
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-07T23:36:26Z"
lastCommitAt: "2026-12-30T11:09:14Z"
lastReleaseAt: "2026-12-29T06:35:54Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 92
undervaluedScore: 57
maintainers: ["SammyBytes"]
openGraphImageUrl: "https://opengraph.githubassets.com/34d1fabce64aafcceab3267917a8c945183ee3b9e65dc6600ba5212db7a0eb7c/SammyBytes/Sam"
---

# Sam (`.sb`)

Sam is a declarative DSL for orchestrating AI agents with schema-validated outputs. Write typed `.sb` flows and execute them directly with `sam run`, or ship them as portable standalone binaries.

Maintained guides live in [`docs/`](https://github.com/SammyBytes/Sam/blob/HEAD/docs/README.md): architecture, compatibility, model compatibility, CI deployment and cost guardrails, diagnostics, capabilities, GitHub App setup, usage accounting and security/data handling.

---

## Overview

Sam treats agent orchestration as a language problem, not a shell-script problem. A `.sb` program describes four things explicitly:

- **Providers** — connection details and protocol capabilities for OpenAI-compatible HTTP APIs.
- **Schemas** — strict contracts for the data an agent must return.
- **Agents** — executors backed by either a local CLI runner or an HTTP provider, with a prompt, timeout, token limits, and retry policies.
- **Flows** — typed procedures with variables, conditionals, sequential `for` loops, `for` expressions that collect `yield`ed values, early returns, and safe or unsafe agent invocation.
