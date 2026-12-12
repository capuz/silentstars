---
repo: "Stellenbosch-Technologies/rhebok"
name: "rhebok"
description: "Local retrieval and memory for AI coding agents"
readmeQualityOk: true
url: "https://github.com/Stellenbosch-Technologies/rhebok"
homepage: "https://stelltec.com/rhebok/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["ai-agents", "claude-code", "codex", "embeddings", "knowledge-base", "local-first", "mcp", "ollama", "rag", "rust"]
stars: 14
forks: 7
openIssues: 24
closedIssues: 11
watchers: 0
contributors: 7
recentReleases: 6
createdAt: "2026-11-16T00:52:03Z"
lastCommitAt: "2026-12-12T18:51:44Z"
lastReleaseAt: "2026-12-01T18:23:13Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 55
maintainers: ["Jagma", "dependabot[bot]", "jay23606"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1459390245/92946f8f-13d5-4fbf-adca-8645397c39df"
discussionCount: 0
---

# rhebok

Your coding agent starts every session knowing nothing you have not pasted in.
The decision you wrote up last month, the fix you found in yesterday's
session, the paper in your Downloads folder: it can use none of them unless
you find them and hand them over.

rhebok hands them over. It is local, semantic search over your own knowledge
base (notes, papers, web clippings and past agent sessions), and it adds what
is relevant to your coding agent's prompts automatically.

rhebok indexes the folders you point it at, embeds them with a small model
running on your own machine through [Ollama](https://ollama.com), and serves
the results two ways:

- **Automatic context.** A prompt hook adds the most relevant passages to
  every prompt, but only when they clear a confidence gate.
- **On-demand search.** An MCP tool lets the agent search your knowledge base
  whenever it decides to.

It works with Claude Code, Codex, Gemini CLI, Cursor and Claude Desktop. It
also keeps durable memories (lessons and facts that carry across sessions) and
has a local web dashboard for searching, exploring and configuring everything.
