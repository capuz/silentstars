---
repo: "kuugakw/dsh-ai-for-memory"
name: "dsh-ai-for-memory"
description: "Layered project memory for DeepSeek Harness: process log, archive, snapshots, context cleanup/restore, knowledge search, risk-reviewed decisions, and an optional Web panel with SQL/RAG."
originalDescription: "Layered project memory for DeepSeek Harness: process log, archive, snapshots, context cleanup/restore, knowledge search, risk-reviewed decisions, and an optional Web panel with SQL/RAG."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kuugakw/dsh-ai-for-memory"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-memory", "bm25", "deepseek-harness", "dsh-plugin", "memory", "compaction", "context-management"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-12T14:14:23Z"
lastCommitAt: "2027-01-02T10:41:43Z"
lastReleaseAt: "2027-01-01T14:03:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 47
maintainers: ["kuugakw", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5448ce9ceb770755637a01ae3d23b3ca5bce891672d65f987bd3509dd2dc9a88/kuugakw/dsh-ai-for-memory"
---

# AI for Memory — Project-Level Memory Plugin for DSH


> **Project-level memory, not a chat-log bookmark folder.** AI for Memory adds six layers of accuracy memory, one AI-facing user-profile layer, eleven `aim_*` tools, and a Web panel to DSH. Project facts are stored one sentence each, reviewable and portable. Before conversation context is cleaned up, it is archived; afterward it can be searched by question and restored within a budget. Cross-conversation reading is off by default and, when needed, is authorized per conversation in the panel. Local-first by default: no network access, no API key required, JSON as the foundation, and model self-reports are unconfirmed by default.
>
> Best suited for projects that treat AI as a long-term collaborator, where conventions, bug fixes, decisions, and context need to persist across turns without handing them to unreviewable cloud memory. For installation, see [Quick Start](#快速开始); for versions and updates, see [CHANGELOG](https://github.com/kuugakw/dsh-ai-for-memory/blob/HEAD/CHANGELOG.md).
