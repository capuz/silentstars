---
repo: "mirabase/mirabase"
name: "mirabase"
description: "Agentic Dropbox. Files in, memory out: people and AI agents share files, knowledge and memory in one place, and each agent gets precise context."
readmeQualityOk: true
url: "https://github.com/mirabase/mirabase"
homepage: "https://mirabase.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["agent-memory", "ai-agents", "context-engineering", "knowledge-base", "llm", "mcp", "model-context-protocol", "rag", "self-hosted", "agentic-ai"]
stars: 201
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 5
createdAt: "2026-12-07T09:34:39Z"
lastCommitAt: "2026-12-14T10:01:57Z"
lastReleaseAt: "2026-12-12T14:02:20Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 23
maintainers: ["wanikua"]
openGraphImageUrl: "https://opengraph.githubassets.com/efcbac1a2b529b700bcb5bab046850e83d899106a3b614fb66fbade08ca57049/mirabase/mirabase"
discussionCount: 4
---

**Mirabase is everything you need to give your agents better context: one open-source engine for versioned files, a knowledge base, long-term memory, and the Context Compiler—coherent across your agent network.** Claude Code, Codex and other clients share a Space over MCP or the REST API, each with its own permissions.

[Try it locally](#run-it-in-one-container) · [Connect an agent](#connect-your-agent-or-your-code) · [Deploy on a server](#deploy) · [See how we measure it](https://github.com/mirabase/mirabase/blob/HEAD/docs/benchmarks.md)

Suppose your team changes the release date in `launch.md` from Friday to Monday. The next agent can search the latest version, inspect the diff and call `POST /v2/retrieval/context` for cited passages within a token budget. Connect a language model to extract memories in the background, each linked to the source version and sentence.

In a [LoCoMo evaluation](#benchmarks) with Claude Haiku, the Context Compiler reduced average input per question from 31,299 to 5,510 tokens. Accuracy went from 86.10% to 82.92% on the same 1,540 non-adversarial questions.
