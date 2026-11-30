---
repo: "roomi-fields/rtfm"
name: "rtfm"
description: "The open retrieval layer for AI coding agents. Indexes code, docs, legal, research, data — 24 parsers (incl. EPUB, DOCX, ODT, MIDI, audio), FTS5 + semantic search, knowledge graph. Serves surgical context via MCP. Open source, local, free."
readmeQualityOk: true
url: "https://github.com/roomi-fields/rtfm"
homepage: "https://rtfm.roomi-fields.com/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agents", "claude", "claude-code", "code-search", "embeddings", "fts", "mcp", "mcp-server", "rag", "retrieval"]
stars: 27
forks: 6
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-02-20T21:37:42Z"
lastCommitAt: "2026-11-30T12:40:19Z"
lastReleaseAt: "2026-05-04T18:46:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 54
maintainers: ["roomi-fields"]
openGraphImageUrl: "https://opengraph.githubassets.com/025c77243495cb1fa5d592cba2e11df1fe2c9533df29304d353fdc30d0165683/roomi-fields/rtfm"
---

# RTFM

***Retrieve The Forgotten Memory***

### The open retrieval layer your AI agent was missing

Index everything in your project — code, docs, PDFs, legal texts, research, data — and your agent finds the right context instantly. No hallucinations. No cloud. No API costs.

**Fewer calls per search:** one query returns ranked hits across code, docs and PDFs — a few hundred tokens of pointers — instead of a chain of grep, glob and whole-file reads.

**`Free · Local · Open Source · MIT`**

---

## The problem

Your AI agent is flying blind.

It greps through thousands of files, misses the doc that answers the question, invents modules that don't exist, forgets what you decided last session. The bigger the project, the worse it gets. You've added a smarter model. It didn't help. Because the bottleneck isn't intelligence — it's **retrieval**.

Code indexers (Augment, Sourcegraph, Cursor) only see code. But your project isn't just code. It's specs, PRs, architecture decisions, research papers, PDFs, regulations, vault notes — the context your agent needs to stop guessing.
