---
repo: "JohnnyFiv3r/Core-Memory"
name: "Core-Memory"
description: "Drop-in causal memory for AI agents. Append-only event store with associations and bounded memory injection."
readmeQualityOk: true
url: "https://github.com/JohnnyFiv3r/Core-Memory"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["agent-framework", "agent-memory", "ai-agents", "ai-infrastructure", "event-sourcing", "knowledge-graph", "llm-agents"]
stars: 26
forks: 3
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 5
recentReleases: 7
createdAt: "2026-02-27T02:17:32Z"
lastCommitAt: "2026-12-16T16:22:27Z"
lastReleaseAt: "2026-11-29T14:56:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 51
maintainers: ["JohnnyFiv3r"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ef649c13c138b3514204c672236551cf5e3f0c2879b137e0fc0beb95f219406/JohnnyFiv3r/Core-Memory"
---

Every event kept verbatim in PostgreSQL, read by a model you choose and related by a judge, so agents recall <i>what was said</i> and <i>what still holds</i>.

## Core Memory

Give your AI agents memory that keeps the record straight. Core Memory 2 is a self-hosted memory engine, rewritten from the ground up in Rust. It turns any stream of source events into durable, auditable memory in PostgreSQL: chat messages, documents, CRM record changes and an agent's tool calls. Run it as a command, as an HTTP service, or inside your own database.

Most memory layers summarize what they are given and keep the summary. Core Memory keeps the original. The full text of every event is the memory. What models add is structure on top of that text, never a rewrite in its place.

**Keep every event, exactly:** Each event is admitted with its exact bytes and a stable identity, cut into deterministic chunks, and committed in one transaction. Offer it again and the answer is `replay`, never a duplicate.
