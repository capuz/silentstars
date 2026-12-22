---
repo: "freema/vellum"
name: "vellum"
description: "Lightweight self-hosted MCP server over a folder of markdown files. One Go binary, embedded React SPA, no DB."
readmeQualityOk: true
url: "https://github.com/freema/vellum"
homepage: "https://freema.github.io/vellum/"
language: "Go"
languages: ["Go"]
languagePcts: [64]
topics: ["claude", "docker", "golang", "knowledge-base", "markdown", "mcp", "mcp-server", "model-context-protocol", "note-taking", "notes"]
stars: 11
forks: 3
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-07-03T18:46:32Z"
lastCommitAt: "2026-12-22T20:23:57Z"
lastReleaseAt: "2026-10-01T06:29:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 39
maintainers: ["freema", "jaytheletterj"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6dcf3f3f1bee8040a6d5c6b9fb321331a841f678529e3ef69b303b23107a6dc/freema/vellum"
discussionCount: 0
---

# vellum

> *a calm window into a folder of markdown*

A lightweight **MCP server** over a folder of markdown files. One static Go
binary with an embedded web UI, one ~24 MB Docker image, ~5 MB idle RAM.
Run it on your laptop next to your editor (`vellum mcp ~/notes`), or
self-host it with `docker compose up -d`.

**Deliberately light**: the smallest stack that just works, for one person
or a small team.

- **Your data is flat markdown.** Portable, readable in any editor, git or
  Obsidian. No lock-in, no database, no embeddings.
- **vellum never calls an LLM itself.** The optional curator tools prepare
  context; the agent on *your* side decides.
- **The vault layer is dumb and deterministic.** Everything is a file;
  config is environment variables.
- **Structure is a feature.** `inbox/`, `projects/`, `archive/`, not a
  pile of files. Unfiled notes land in the inbox, and a folder can say
  what it is for in an `_index.md` note.
- **Small MCP tool surface** (17 tools) and lean answers: agents read an
  outline, a section or a page of hits instead of whole notes, so less
  context is burned.
