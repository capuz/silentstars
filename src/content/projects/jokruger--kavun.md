---
repo: "jokruger/kavun"
name: "kavun"
description: "Kavun is a lightweight, high performance, embeddable scripting language for Go, featuring first-class records, lambda-based pipelines, f-strings, and a sandboxable VM."
readmeQualityOk: true
url: "https://github.com/jokruger/kavun"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["golang", "lambda-functions", "scripting-language", "vm", "f-strings", "bytecode", "compiler", "decimal", "dsl", "embeddable"]
stars: 26
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-03-10T06:35:43Z"
lastCommitAt: "2026-12-18T09:55:43Z"
lastReleaseAt: "2026-12-11T09:33:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 51
maintainers: ["jokruger"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1177568807/7a9d2df1-968a-49ca-ad91-a7882a29babe"
discussionCount: 1
---

# Kavun

Kavun (кавун, watermelon) is a lightweight, fast, embeddable scripting language for Go, built for code that has to
be right: business rules, financial calculations, game logic, and scripts written by AI agents. **Types are
optional**: leave them out where simplicity matters, or declare them on variables, parameters and results where
you want a contract. A declared contract is checked at compile time where possible and at run time otherwise.
**Nothing fails silently**: every operation answers a valid value or raises a catchable error. There is no silent
`undefined`, `NaN`, wrap-around or text-to-number guessing, and every error comes with a hint that says what to
write instead. Scripts run on a deterministic bytecode VM written in pure Go. A module grant sandboxes them, so
embedding Kavun in Go services and tools is straightforward.

**Use cases:** business rules and decisioning, financial calculations, game logic, internal tooling, and sandboxed
scripts and queries written by AI agents.
