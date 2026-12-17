---
repo: "manobhisriram/Ratchet"
name: "Ratchet"
description: "Crash-safe, self-improving AI agents. Ratchet journals every step so agents resume after failures without repeating real actions, and learns from its own failures through eval-gated, human-approved fixes."
readmeQualityOk: true
url: "https://github.com/manobhisriram/Ratchet"
homepage: "https://manobhisriram.github.io/Ratchet/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["agent-harness", "ai-agents", "anthropic", "chaos-engineering", "durable-execution", "evals", "harness-engineering", "idempotency", "llm", "llm-evaluation"]
stars: 18
forks: 2
openIssues: 4
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-12-06T04:15:05Z"
lastCommitAt: "2026-12-17T05:28:42Z"
lastReleaseAt: "2026-12-06T05:38:01Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 81
undervaluedScore: 38
maintainers: ["manobhisriram", "dependabot[bot]", "Daronely"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1485377349/3dd7bd41-8bab-4fe8-8fb9-31692732684d"
discussionCount: 1
---

# Ratchet

**A crash-safe runtime for tool-using AI agents that improves its own harness from failures, safely.**

**Documentation: [manobhisriram.github.io/Ratchet](https://manobhisriram.github.io/Ratchet/)**

AI agents that take real actions (refunds, emails, password resets, access grants) fail in two ways:

* **The process dies in the middle of the work.** The machine restarts, the model API returns 429, a tool times out. A typical agent loop starts over and refunds the customer twice.
* **The harness is wrong.** The instructions miss a policy edge case or the tool policy is too loose, and the same mistake repeats until someone notices.

Ratchet fixes the first with a **durable journal and an effect ledger**. Every model and tool call is journaled before and after it runs, side effects carry deterministic idempotency keys, and a resumed run never repeats completed work. When it cannot know whether an irreversible call happened, it asks a human instead of guessing.
