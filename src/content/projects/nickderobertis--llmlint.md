---
repo: "nickderobertis/llmlint"
name: "llmlint"
description: "The next generation of linting: an LLM as a judge for code-quality checks deterministic linters can't express. Built on oneharness."
readmeQualityOk: true
url: "https://github.com/nickderobertis/llmlint"
language: "Rust"
languages: ["Rust"]
languagePcts: [68]
stars: 7
forks: 2
openIssues: 42
closedIssues: 65
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-06-23T15:53:39Z"
lastCommitAt: "2026-12-26T19:39:08Z"
lastReleaseAt: "2026-06-24T12:56:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 48
maintainers: ["nickderobertis"]
openGraphImageUrl: "https://opengraph.githubassets.com/568cd1e477d2a9d0a4ab4930d68a1e988b84cfa36b008c58d03eca8e6f01fc30/nickderobertis/llmlint"
---

# llmlint

**The next generation of linting: an LLM as a judge.** `llmlint` enforces the
code-quality checks a human reviewer normally makes — adherence to architectural
patterns, coding-style intent, alignment to organization objectives — that
deterministic linters can't express. It is **additive** to your existing linters,
not a replacement: keep using deterministic tools for everything they can already
check, and reach for llmlint only for the judgment calls.

Each check is a **rule**: a statement about your code that is judged `true`
(holds) or `false` (a violation). A single fast Rust binary, llmlint **batches**
your rules into as few harness calls as it can, then drives a real coding harness
(Claude Code, Codex, Cursor, …) through
[`oneharness`](https://github.com/nickderobertis/oneharness) to read the relevant
files and decide, and reports the violations — with file and line numbers where
they can be pinned down. Because the gate is "just a config file," llmlint drops
into CI next to your other linters.

By default llmlint reports the failing rules (with the locations it could pin
down) and a one-line summary — passing, skipped, and not-relevant rules are just
counted:
