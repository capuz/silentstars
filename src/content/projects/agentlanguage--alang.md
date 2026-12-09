---
repo: "agentlanguage/alang"
name: "alang"
description: "The interpreter, runtime, and the specification"
readmeQualityOk: true
url: "https://github.com/agentlanguage/alang"
language: "Go"
languages: ["Go"]
languagePcts: [79]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-09T03:22:20Z"
lastCommitAt: "2026-12-09T17:14:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 31
maintainers: ["rakyll"]
openGraphImageUrl: "https://opengraph.githubassets.com/62f7f15dc84675eb368205abd2a730b656724ad0253da47bedafaca9d527f1db/agentlanguage/alang"
---

# <img src="https://raw.githubusercontent.com/agentlanguage/alang/HEAD/playground/logo.svg" alt="" width="40" align="top"> alang

A small language for building with AI agents. It looks like Python, but it is
functional: values never change, every block produces a value, and data flows
through pipes. Agents, tools, prompt templates and MCP servers are built in.

alang is functional but not pure. Functions are values (lambdas, closures,
`partial`), and there is no `while`, `break` or class; you use comprehensions,
pipes and recursion instead. Side effects are not restricted, though: `print`,
file and shell tools, and agent calls can happen anywhere, and a name can be
rebound to a new value.

> **Note:** alang started as a tool for teaching new programmers the basics
> of agentic applications: agents, tools, prompts, and how agents work
> together. Along the way, a second goal emerged: improving the security of
> agentic systems with a minimal runtime that is easy to audit and trace.
