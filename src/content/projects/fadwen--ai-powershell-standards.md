---
repo: "fadwen/ai-powershell-standards"
name: "ai-powershell-standards"
description: "PowerShell coding standards for AI coding agents. One set of rules, with IDs and tested examples, is generated into the files that GitHub Copilot, Claude Code, and Codex read, with skills and an installer that keeps projects in sync. Targets PowerShell 7.6 LTS, Windows PowerShell 5.1, Pester 6, and PlatyPS."
readmeQualityOk: true
url: "https://github.com/fadwen/ai-powershell-standards"
homepage: "https://techbyjeff.net"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [100]
topics: ["powershell", "claude-code", "claude-skills", "copilot-coding-agent", "pester", "windows-powershell", "codex", "agent-skills", "agents-md", "ai-coding-agents"]
stars: 24
forks: 4
openIssues: 11
closedIssues: 35
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2025-06-01T07:01:59Z"
lastCommitAt: "2026-12-25T03:53:22Z"
lastReleaseAt: "2026-12-23T02:53:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 68
maintainers: ["fadwen", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a830f5080feb29e0289f81afee54268dc97ca72f4326cac202765a58089a27d2/fadwen/ai-powershell-standards"
---

# AI PowerShell Standards

PowerShell coding standards written for AI coding agents. One set of rules is generated into the
files that GitHub Copilot, Claude Code, and Codex each read, so that all three write and review
PowerShell the same way.

The rules target PowerShell 7.6 (LTS), with Windows PowerShell 5.1 as a compatibility target that a
project opts into, Pester 6, and Microsoft.PowerShell.PlatyPS 1.x. Statements in the rules about
how PowerShell and Pester behave were measured, and each one names the releases that it was run on.
The [version rules](https://github.com/fadwen/ai-powershell-standards/blob/HEAD/.github/instructions/powershell-version.instructions.md) hold the support
lifecycle, the features that differ between versions, the changes in behaviour, and the version of
each tool that the statements were last measured on.
