---
repo: "SammyBytes/Sam"
name: "Sam"
description: "Sam (.sb) — a DSL for orchestrating AI agents and automation workflows."
readmeQualityOk: true
url: "https://github.com/SammyBytes/Sam"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["bun", "dsl", "dsl-syntax", "inteligencia-artificial", "lenguage", "sam", "typescript", "unix-philosophy"]
stars: 8
forks: 0
openIssues: 8
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-11-07T23:36:26Z"
lastCommitAt: "2026-12-15T15:09:39Z"
lastReleaseAt: "2026-12-14T06:11:21Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["SammyBytes", "dependabot[bot]", "sam-sentinel[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8eaa8e811ee1e1676287066c01e5b3f0722499cd12285a9cfbc2ac3924e0a9e6/SammyBytes/Sam"
---

# Sam (`.sb`)

Sam is a declarative DSL for orchestrating AI agents with schema-validated outputs. Write typed `.sb` flows and execute them directly with `sam run`, or ship them as portable standalone binaries.

---

## Overview

Sam treats agent orchestration as a language problem, not a shell-script problem. A `.sb` program describes four things explicitly:

- **Providers** — connection details and protocol capabilities for OpenAI-compatible HTTP APIs.
- **Schemas** — strict contracts for the data an agent must return.
- **Agents** — executors backed by either a local CLI runner or an HTTP provider, with a prompt, timeout, token limits, and retry policies.
- **Flows** — typed procedures with variables, conditionals, sequential `for` loops, `for` expressions that collect `yield`ed values, early returns, and safe or unsafe agent invocation.

The toolchain is built with **Bun**, **TypeScript**, **Citty**, and **Zod**. Programs are parsed into a typed AST, emitted as temporary TypeScript, validated at runtime, and executed through the `@sam-lang/runtime` SDK.

## Your first program

A Sam program combines a contract, an executor, and a procedure. Create `review.sb`:
