---
repo: "NEXUS-OpenSource/nexus"
name: "nexus"
description: "Local-first desktop workspace to understand any codebase without AI — architecture map, cycles, hotspots, shareable report — and let AI agents change it only through approvals, in an isolated Git worktree with sandboxed commands. Works with Ollama and other local models. macOS, Windows, Linux. MIT."
readmeQualityOk: true
url: "https://github.com/NEXUS-OpenSource/nexus"
homepage: "https://nexus-opensource.github.io/nexus/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [64, 32]
topics: ["ai-agents", "code-intelligence", "codebase-visualization", "coding-agent", "desktop-app", "developer-tools", "llm", "local-first", "ollama", "react"]
stars: 5
forks: 2
openIssues: 4
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 2
createdAt: "2026-11-17T01:10:36Z"
lastCommitAt: "2026-12-10T15:54:44Z"
lastReleaseAt: "2026-11-25T04:03:02Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 79
undervaluedScore: 53
maintainers: ["yazhiniyanMS", "V-yasaswini", "20vaidehiv-lgtm"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ccf695468c035b58b45c6c4b30ad1da30d31c20b4cabcb3d1e7fcb1fc8386c4/NEXUS-OpenSource/nexus"
---

An open-source desktop workspace for macOS, Windows and Linux. It maps any local project without AI,<br>
and lets AI agents propose changes in an isolated copy that reach your files only after you approve the diff.

---

## Why NEXUS

Most AI coding tools start with an agent. NEXUS starts with **understanding**, and puts every change behind your approval.

- **See the shape of a codebase in seconds, with no AI and no API key.** Modules and the imports between them, dependency cycles, the most-imported files, symbols and references, search across all your projects.
- **Share it without sharing the code.** One click makes a self-contained HTML report — architecture graph, hotspots, dependencies, findings — with file paths and names but no source code. [See a real one](https://github.com/NEXUS-OpenSource/nexus/blob/HEAD/docs/assets/demo/nexus-report.html) (download it and open it in a browser). The map also copies as a Mermaid diagram that GitHub renders in READMEs and issues, and Model Lab results copy as a Markdown table — names and numbers, never code or prompts.
