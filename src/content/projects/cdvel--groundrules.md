---
repo: "cdvel/groundrules"
name: "groundrules"
description: "Every permission, hook and MCP server Claude Code will use, traced to its settings file, plus an audit of the risky ones. Rust CLI and GitHub Action."
readmeQualityOk: true
url: "https://github.com/cdvel/groundrules"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["claude-code", "static-analysis", "harness-security"]
stars: 5
forks: 0
openIssues: 10
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-25T11:33:02Z"
lastCommitAt: "2026-12-29T05:30:26Z"
lastReleaseAt: "2026-12-29T05:33:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 47
maintainers: ["cdvel", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/138a472ae960312579df8115a6e66a38d3fe7e0e83028b735d65b9dbd0c55b61/cdvel/groundrules"
---

# groundrules

**Reports what a coding agent's configuration lets it do without asking, and the file that allows it.**

Rust 1.85+ · Linux and macOS · MIT license · supports Claude Code; Codex and Cursor not yet

[Uses](#uses) · [Install](#install) · [Commands](#commands) · [Tests](#tests) · [Architecture](https://github.com/cdvel/groundrules/blob/HEAD/docs/ARCHITECTURE.md) · [Rules](https://github.com/cdvel/groundrules/blob/HEAD/docs/rules.md)

You clone a repository, open Claude Code, and it asks whether you trust the folder. If you say yes, the repository's settings take effect. A hook in them can run a downloaded script every time a session starts. An allow rule such as `Bash(python3 *)` lets Python read the `.env` file the same settings deny to Claude Code's file tools. No single settings file tells you this, because rules merge across files and some only apply after you trust the folder.
