---
repo: "momonpya/eggshell"
name: "eggshell"
description: "Local memory for Codex. Reuse work across chats without LLM calls to organize it."
readmeQualityOk: true
url: "https://github.com/momonpya/eggshell"
language: "Lean"
languages: ["Lean"]
languagePcts: [94]
topics: ["agent-memory", "codex", "lean", "work-graph", "ai-agents", "coding-agent", "context-engineering", "developer-tools", "local-first", "openai-codex"]
stars: 29
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-29T14:14:24Z"
lastCommitAt: "2026-12-07T12:31:43Z"
lastReleaseAt: "2026-08-29T14:20:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 35
maintainers: ["momonpya"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1350640067/91d6ed05-0fcb-4e9d-b892-101c10537052"
---

Reuse prior work across independent AI agent chats, with local memory and no LLM calls to organize it.

Eggshell is **local memory that helps AI agents use fewer tokens**.
It turns work from one chat into reusable evidence for the next: repository
searches, commands, documentation findings, and conclusions. Carry useful work
into a new chat and avoid repeating an investigation you have already done.

Memory is built and organized locally, **without LLM calls or additional billed
tokens for memory management**. Your agent still consumes normal task and
handoff tokens. See the [measured token savings and their scope](#evidence).

### Why a graph of evidence?

A useful memory needs more than a previous answer. It needs the observations
that support that answer, the conditions under which it holds, and a way to
find the relevant parts when the next question is different.
