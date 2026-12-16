---
repo: "hmans/means"
name: "means"
description: "A potential successor to Beans. Metabeans!"
readmeQualityOk: true
url: "https://github.com/hmans/means"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 10
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-04-17T17:19:34Z"
lastCommitAt: "2026-12-16T09:10:25Z"
lastReleaseAt: "2026-12-16T08:21:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 64
maintainers: ["hmans"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c337a7622ec64fb986af10ee84ad50600f654c43916c653d1e32bdebfe4ab18/hmans/means"
---

# means

means manages collections of Markdown documents with structured metadata.
Use it for issue tracking, research notes, agent memory, and other document
workflows. It ships as a single Go binary with a CLI, terminal browser, and MCP
server for agents.

A collection is a directory of Markdown files with YAML frontmatter. Its
`MEANS.md` defines a JSON Schema for application data and provides workflow
guidance. The files are the source of truth: edit them with means, your editor,
or other tools. No managed daemon is required.

means is in early development. It includes:

- Document creation, editing, and deletion with stable IDs and stale-write checks.
- Full-text search, metadata filters and sorting, and opt-in semantic search.
- An interactive terminal browser with Markdown previews.
- Schema validation, document references, backlinks and collection diagnostics.
- JSON input/output and a stdio MCP server.
- A public Go package for direct collection access.

## Install

Install with [mise](https://mise.jdx.dev/) from GitHub Releases:

```sh
mise use -g github:hmans/means@latest
```
