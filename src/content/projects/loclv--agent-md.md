---
repo: "loclv/agent-md"
name: "agent-md"
description: "agent-md - A CLI that helps you write LLM-friendly markdown"
readmeQualityOk: true
url: "https://github.com/loclv/agent-md"
homepage: "https://agent-md-551.pages.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["agent", "agent-md", "agents", "markdown", "cli", "formatter", "linter"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-03-21T17:47:46Z"
lastCommitAt: "2026-12-29T08:07:40Z"
lastReleaseAt: "2026-11-09T19:54:55Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 62
maintainers: ["loclv"]
openGraphImageUrl: "https://opengraph.githubassets.com/413fa91b6bf6f8399caa21e440c97f7cd0216a7bc8371c29622c1fc2c2aa93ad/loclv/agent-md"
---

# `agent-md` - A CLI that helps you write LLM-friendly markdown

Format markdown files for LLMs and AI Agents:

Heading text preserves trailing `#` characters unless whitespace separates them from a closing marker.
Heading text has trailing colons removed during formatting (e.g., `## 1. header:` becomes `## 1. header`).
Bold markers are removed during formatting (e.g., `**bold**` becomes `bold`, including in headings).
Fenced code blocks support backticks and tildes, including longer fences around shorter ones.
Fence-like lines with trailing text remain code until a valid closing fence appears.
Fence markers in YAML frontmatter do not open Markdown code blocks.
