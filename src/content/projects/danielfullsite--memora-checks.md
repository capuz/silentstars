---
repo: "danielfullsite/memora-checks"
name: "memora-checks"
description: "Your app looks up documents before an AI answers. Change the embedding model, chunking, reranker or index and some questions can lose the right one. This names them. RAG regression testing for Python and Node, locally or in CI. Works with LangChain and LlamaIndex."
readmeQualityOk: true
url: "https://github.com/danielfullsite/memora-checks"
homepage: "https://memora.services/try#own"
language: "Python"
languages: ["Python", "HTML", "JavaScript"]
languagePcts: [51, 26, 23]
topics: ["javascript", "llm-evaluation", "python", "rag", "rag-evaluation", "regression-testing", "retrieval", "retrieval-augmented-generation", "ai-agents", "cli"]
stars: 7
forks: 32
openIssues: 11
closedIssues: 43
watchers: 0
contributors: 30
recentReleases: 10
createdAt: "2026-12-16T03:18:08Z"
lastCommitAt: "2026-12-29T15:44:19Z"
lastReleaseAt: "2026-12-26T19:00:30Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 78
maintainers: ["danielfullsite", "claude", "ramonfaurdaniel-png"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1498658533/16c167c1-272a-48fd-bc53-c15f001c35fe"
discussionCount: 2
---

Memora Checks

  For developers whose app looks up documents before an AI answers. After you change the embedding model, chunking, reranker or index, Memora Checks compares both versions question by question and names the ones that lost their source.

  English · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a>

- **Per-question results.** Every lost or gained source, with its rank before and after.
- **Made for CI and pre-commit.** Exit code 1 when a question loses its source. [Set it up](https://github.com/danielfullsite/memora-checks/blob/HEAD/docs/guide.md#make-the-check-part-of-your-next-release).
- **Python and Node.js.** The same comparison from either command line, or as a library.
- **Text, JSON, CSV or HTML.** The HTML report is a single file you can open and share.
- **Runs on your machine.** No dependencies, no account and no API key.

## A comment on each pull request

> ### 🔴 Memora: 2 of 10 search tests got worse
> 8 still find their source.
>
> **Do you ship to Canada?**<br>
> Before: `shipping.md` came 1st<br>
> Now: nothing is found
