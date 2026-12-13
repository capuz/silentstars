---
repo: "xKnockOut/Atlas-IDE-Expert"
name: "Atlas-IDE-Expert"
description: "Atlas IDE Expert – RAD Studio plugin for Delphi: static code analysis with hundreds of rules, smarter code completion, navigation and refactoring, plus an MCP server that lets AI assistants work inside the IDE."
readmeQualityOk: true
url: "https://github.com/xKnockOut/Atlas-IDE-Expert"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [99]
topics: ["code-completion", "ide-plugin", "object-pascal", "rad-studio", "refactoring", "delphi", "code-quality", "mcp-server", "sarif", "static-code-analysis"]
stars: 17
forks: 1
openIssues: 283
closedIssues: 1435
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-07T17:20:51Z"
lastCommitAt: "2026-12-13T16:45:23Z"
lastReleaseAt: "2026-11-16T21:54:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine", "under_pressure"]
healthScore: 97
undervaluedScore: 50
maintainers: ["xKnockOut"]
openGraphImageUrl: "https://opengraph.githubassets.com/968e3f2aa0582ab99792479781ddd72f215fd74c7855a0fbf341c68204610dad/xKnockOut/Atlas-IDE-Expert"
fundingLinks: ["CUSTOM:https://www.paypal.com/paypalme/xKnockOut288"]
---

# Atlas IDE Expert

*Deutsche Fassung: [README_DE.md](https://github.com/xKnockOut/Atlas-IDE-Expert/blob/HEAD/README_DE.md). The user documentation is available in English ([Documentation](#documentation)); developer documents such as the architecture and the handover notes are German.*

Atlas is an expert for RAD Studio (Delphi/Object Pascal). It replaces the built-in Code Insight with its own windows and adds code analysis with 412 check rules, refactorings, navigation, form support, testing and debugging aids and its own welcome page to the IDE. The data comes from the **Atlas server**, a language server (LSP) of its own that indexes the project and also runs without the IDE as a linter or as an MCP server for Claude Code. From 2.0 the plugin consists of the core package `Atlas.IDE.Base` and 15 module packages that you install as needed ([Structure](#structure)).

Features and roadmap are tracked in the [issues](https://github.com/xKnockOut/Atlas-IDE-Expert/issues).
