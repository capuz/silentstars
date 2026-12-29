---
repo: "indigokarasu/chronicle-agent-context-and-memory"
name: "chronicle-agent-context-and-memory"
description: "Local-first long-term memory and safer context compression for Hermes Agent — SQLite, no required services."
readmeQualityOk: true
url: "https://github.com/indigokarasu/chronicle-agent-context-and-memory"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["chronicle", "hermes-agent", "memory", "plugin", "ai-context", "context", "python", "sqlite", "ai-agent", "ai-memory"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 26
watchers: 0
contributors: 4
recentReleases: 8
createdAt: "2026-06-03T20:36:11Z"
lastCommitAt: "2026-12-29T00:11:25Z"
lastReleaseAt: "2026-12-28T00:08:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 56
maintainers: ["indigokarasu", "pm-onyx-bot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1258694211/29bfa102-6055-48a0-9465-ccb1a096372c"
---

# Chronicle

### Local-first memory for Hermes and any other agent, that survives restarts, long chats, and context compression.

Version: 5.18.0.

Chronicle gives your Hermes agent durable long-term memory and safer working-memory
compression in one install. Names, preferences, decisions, and prior work stay on
your machine in SQLite; relevant memories come back when they are useful.

## Why Chronicle

- **Local by default.** No account, API key, or hosted memory service is required, and
  memory content never leaves the host unless you set `embeddings.allow_remote` or
  `extraction.llm.allow_remote` to true ([where memory is allowed to go](https://github.com/indigokarasu/chronicle-agent-context-and-memory/blob/HEAD/docs/security.md)).
- **Survives context compression.** Chronicle persists a span before the context
  engine evicts it, then rehydrates relevant memory later.
- **Inspectable and correctable.** Memories are event-sourced with provenance,
  history, correction, forgetting, and access-control tools.
- **Honest when evidence is weak.** Retrieval can fall back to captured turns and
  abstains instead of confidently inventing an answer.
