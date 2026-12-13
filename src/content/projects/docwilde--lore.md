---
repo: "docwilde/LORE"
name: "LORE"
description: "Shared local memory for Claude Code, Codex and Google Antigravity. Each loads user and project memory through its own native hooks; Antigravity no longer needs DOXA. Searchable transcripts, evidence-linked beliefs, reviewed facts and signed sync."
readmeQualityOk: true
url: "https://github.com/docwilde/LORE"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [53, 46]
topics: ["ai-agents", "claude-code", "claude-code-plugin", "memory", "sqlite", "llm", "agent-memory", "belief-graph", "codex", "doxa"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-08-21T13:20:42Z"
lastCommitAt: "2026-12-13T18:17:03Z"
lastReleaseAt: "2026-08-28T16:25:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 54
maintainers: ["docwilde", "alchimestre"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1341834113/0677910d-1df5-4b24-976e-7152876f7206"
---

# LORE — Lots Of Reconciled Engrams

**Shared local memory for Claude Code, Codex, and Gemini via Google Antigravity.**
LORE carries curated facts across sessions, keeps citations on derived beliefs,
and makes earlier conversations searchable. Each agent loads memory through
native hooks when configured.

[Claude Code setup](#claude-code) · [Codex setup](#codex) · [Google Antigravity setup](#google-antigravity)

> **Warning**
>
> **Beta.** Commands, caps, and configuration may change between releases.
> LORE indexes local transcripts; Claude review sends a scrubbed digest to
> the session's Anthropic endpoint. `/lore:setup` edits Claude settings.
> Hooks and model tools stage curated changes for review; the deriver writes
> beliefs directly. Sync is off until configured. Read [Data & safety](#data--safety).

LORE keeps recall separate from authority: a belief carries citations,
and relations between beliefs do not turn them into approved facts.

## What you get

LORE 0.62.44 finds commands and short tool outputs in session search. Run
`lore index --force` once to add older calls.
[Release notes](https://github.com/docwilde/LORE/releases/tag/v0.62.44)
