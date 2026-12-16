---
repo: "eduardogalbiati/craftorio"
name: "craftorio"
description: "Bring your own harness: an open-source desktop app that turns the AI coding harnesses you already use (Claude Code, Codex CLI, Grok Build) into a software factory: roadmaps, test-first workflows, reviews and releases, with human gates."
readmeQualityOk: true
url: "https://github.com/eduardogalbiati/craftorio"
homepage: "https://eduardogalbiati.github.io/craftorio-docs/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [93]
topics: ["ai-agents", "ai-coding", "claude-code", "developer-tools", "electron", "software-factory", "workflow-automation", "agent-harness", "codex", "bring-your-own-harness"]
stars: 5
forks: 3
openIssues: 261
closedIssues: 506
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-11-22T18:42:05Z"
lastCommitAt: "2026-12-16T01:06:06Z"
lastReleaseAt: "2026-11-30T01:22:45Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 71
maintainers: ["eduardogalbiati"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1f1bb1e47575bb62a85464b8fb6e18fe211eae8b9b32897a646f4b9eaac97b3/eduardogalbiati/craftorio"
---

# Craftorio

**Bring your own harness.** Craftorio is an open-source desktop app that turns the AI coding harnesses you already
use (**Claude Code**, **Codex CLI**, **Grok Build**) into a software factory on your machine: a roadmap of issues,
test-first workflows, agents that review each other, releases, and a human gate on every step that cannot be undone.

## Bring your own harness

You may know *bring your own key* and *bring your own model*. Craftorio goes one level up: it does not ship its own
coding agent. It drives the harness you already pay for and trust (the CLI with its own tools, sign-in, permissions and
loop) and adds the process around it.

| Harness | Role in Craftorio |
|---|---|
| Claude Code | required: the default agents, the Oracle and the Supervisor |
| Codex CLI | optional: agents and reviewers on OpenAI models |
| Grok Build | optional: agents on xAI models |

Each agent of a workflow picks its harness and model, so one run can mix them (for example a Claude developer and a
Codex reviewer). Your subscriptions and keys stay in each CLI; Craftorio records every session's time, tokens and cost.
