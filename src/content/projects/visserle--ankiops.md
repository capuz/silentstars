---
repo: "visserle/AnkiOps"
name: "AnkiOps"
description: "Anki ↔ Markdown, with bidirectional sync, custom note types, Git and LLM integration"
readmeQualityOk: true
url: "https://github.com/visserle/AnkiOps"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["anki", "markdown", "llm", "collaboration", "sync", "fs", "git", "mermaid"]
stars: 25
forks: 4
openIssues: 1
closedIssues: 6
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-02-07T20:07:32Z"
lastCommitAt: "2026-12-19T09:33:23Z"
lastReleaseAt: "2026-05-12T19:47:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 51
maintainers: ["visserle", "Clydinite"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae8ea1520c13ef9e138b4847a0d8251ba06f19dfb753a103bf4d6a552dd34277/visserle/AnkiOps"
---

# AnkiOps

AnkiOps is a bidirectional bridge between Anki and the filesystem, where each deck becomes a Markdown file. This lets you manage your collection from your favorite text editor: Edit in plain text, version with Git, enhance with LLMs, and sync changes both ways.

## Advantages

- ✏️ Edit Anki decks as highly readable Markdown files
- 🔄 Two-way sync of notes, note types, decks and media files
- ⚡ Sync thousands of notes in under a second
- ⚙️ Bring your own note types
- ✨ Improve content with programmable LLM tasks
- 👥 Share decks on GitHub and collaborate with others

## How It Works

### 1 Markdown Files

AnkiOps is Markdown-first: Each file represents an Anki deck and notes are separated by a blank line, three dashes, and another blank line. Already existing decks can be exported from Anki, or created from scratch as in the following example:
