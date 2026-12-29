---
repo: "jonathanbae1/basa"
name: "basa"
description: "A Notion-style workspace on plain Markdown files, built so you and your AI agents can work in the same notes."
readmeQualityOk: true
url: "https://github.com/jonathanbae1/basa"
homepage: "https://basa.fyi"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [66, 21]
topics: ["knowledge-base", "local-first", "markdown", "mcp", "notion-alternative", "rust", "swiftui", "gpui", "linux", "macos"]
stars: 6
forks: 1
openIssues: 3
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-09T15:17:18Z"
lastCommitAt: "2026-12-29T08:07:20Z"
lastReleaseAt: "2026-12-22T15:25:53Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 63
maintainers: ["jonathanbae1"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1490070224/7df2bec8-cebe-4785-bb6b-2d021592c37f"
discussionCount: 0
---

**A Notion-style workspace on plain Markdown files, built so you and your AI agents can work in the same notes.**

English | [한국어](https://github.com/jonathanbae1/basa/blob/HEAD/README.ko.md)

## What Basa is

Basa is a note-taking and knowledge app in the spirit of Notion, with two differences:

- **Your notes are files.** A workspace (older versions called it a vault) is a folder of ordinary `.md` files on your own disk. Pages, databases, views
  and templates are stored as Markdown and frontmatter, so you can open them in any editor, keep them in git
  and use them offline. An optional self-hosted hub keeps a copy for sync.
- **Agents are first-class writers.** A command-line tool and an MCP server let AI agents read and edit your workspace
  with the same rules the app uses. Every write names the version it was based on, so an agent never overwrites
  your typing, and every agent change shows up in the app's Inbox with a diff and a Revert button.
