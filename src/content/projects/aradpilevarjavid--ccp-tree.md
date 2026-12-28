---
repo: "AradPilevarJavid/ccp_tree"
name: "ccp_tree"
description: "ccp: Snapshot, blueprint, scaffold  you can instantly capture project structure & files to Markdown/.tree, then regenerate anywhere."
readmeQualityOk: true
url: "https://github.com/AradPilevarJavid/ccp_tree"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 16
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-06-19T20:54:20Z"
lastCommitAt: "2026-12-28T13:50:34Z"
lastReleaseAt: "2026-12-25T08:51:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 39
maintainers: ["AradPilevarJavid", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/61665f271937662282c85a57f5e3e0c453fa427e8f148d2adbc40b2206aa4e78/AradPilevarJavid/ccp_tree"
---

# ccp

(crate: `ccp_tree`)

> Local-first project context, snapshots, scaffolding, and hybrid code search.

`ccp` is a local-first command-line tool for working with codebases. It can:

- capture a project as a portable **snapshot** (Markdown, XML, JSON, or raw text),
- turn a project into a reusable **`.tree` blueprint** and scaffold it again anywhere,
- build a **local code index** and search it with BM25, local semantic embeddings,
  or hybrid retrieval,
- optionally ask a configured **LLM** to explain retrieved code.

Run `ccp setup` in a terminal to save provider settings without editing TOML.

Repository scanning, indexing, lexical search, semantic search, and hybrid ranking
run locally. Indexing and ordinary search never call an LLM, never download a
model, and never send source code to a remote service.

---
