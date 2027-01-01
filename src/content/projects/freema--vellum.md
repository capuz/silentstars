---
repo: "freema/vellum"
name: "vellum"
description: "Lightweight self-hosted MCP server over a folder of markdown files. One Go binary, embedded React SPA, no DB."
readmeQualityOk: true
url: "https://github.com/freema/vellum"
homepage: "https://freema.github.io/vellum/"
language: "Go"
languages: ["Go"]
languagePcts: [62]
topics: ["claude", "docker", "golang", "knowledge-base", "markdown", "mcp", "mcp-server", "model-context-protocol", "note-taking", "notes"]
stars: 12
forks: 4
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-07-03T18:46:32Z"
lastCommitAt: "2027-01-01T11:43:47Z"
lastReleaseAt: "2026-12-22T20:27:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 43
maintainers: ["freema", "jaytheletterj"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf21dac0b601a8c0b05b8b3e6bed17d6dd257510570476c26b2dd3230ee79434/freema/vellum"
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
- **Small MCP tool surface** (17 tools, 20 on the HTTP server) and lean answers: agents read an
  outline, a section or a page of hits instead of whole notes, so less
  context is burned.
