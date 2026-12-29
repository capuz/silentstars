---
repo: "Afnan-0206/clarify-by-examples"
name: "clarify-by-examples"
description: "Coding agent skill that turns ambiguous requirements into concrete examples and acceptance tests before implementation."
readmeQualityOk: true
url: "https://github.com/Afnan-0206/clarify-by-examples"
homepage: "https://afnan-0206.github.io/clarify-by-examples/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["acceptance-testing", "agent-skills", "ai-agents", "claude-code", "code-review", "codex", "developer-productivity", "developer-tools", "requirements-engineering", "software-testing"]
stars: 8
forks: 6
openIssues: 25
closedIssues: 12
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2026-12-15T04:39:28Z"
lastCommitAt: "2026-12-29T17:47:35Z"
lastReleaseAt: "2026-12-15T04:49:26Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "fork_magnet"]
healthScore: 83
undervaluedScore: 60
maintainers: ["Afnan-0206", "alam-nanditha", "ihprokinguni2042-crypto"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0e1ab227e1b8900640e5bb1d95483f46b03828f47d244044c0b167f1699cd19/Afnan-0206/clarify-by-examples"
---

# Clarify by Example

**Turn an unclear ticket into a regression test.** This skill guides your coding assistant to check the project for an answer, ask a focused question when a decision is missing, and test the agreed behavior when you request implementation.

[Try the live playground](https://afnan-0206.github.io/clarify-by-examples/) · [5-minute walkthrough](https://github.com/Afnan-0206/clarify-by-examples/blob/HEAD/docs/quickstart.md) · [Install](#install) · [Run a test](#run-a-test) · [Find an unassigned first issue](https://github.com/Afnan-0206/clarify-by-examples/issues?q=is%3Aissue%20is%3Aopen%20no%3Aassignee%20label%3A%22good%20first%20issue%22) · [Report a problem](https://github.com/Afnan-0206/clarify-by-examples/issues/new/choose)

## Try it

A customer reports missing orders in a CSV. Both implementations produce a valid file. Which one is right?

> **Assistant** 32 orders match the filter, but page two shows 10. Which orders belong in the export?
>
> **You** All 32, regardless of the page.
>
> **Test** Export from pages one and two. Each file must contain IDs 1–32 exactly once and exclude ID 33.
