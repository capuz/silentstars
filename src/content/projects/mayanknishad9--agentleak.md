---
repo: "Mayanknishad9/agentleak"
name: "agentleak"
description: "Find the API keys your AI coding agent saved to disk, and wipe them. Scans Claude Code, Codex, Copilot CLI, Gemini CLI and more. Go CLI, dashboard and Claude Code plugin."
readmeQualityOk: true
url: "https://github.com/Mayanknishad9/agentleak"
homepage: "https://mayanknishad9.github.io/agentleak/"
language: "Go"
languages: ["Go"]
languagePcts: [77]
topics: ["ai-agents", "claude-code", "codex", "devsecops", "golang", "secret-scanning", "secrets", "security", "ai-security", "cli"]
stars: 14
forks: 17
openIssues: 24
closedIssues: 25
watchers: 0
contributors: 15
recentReleases: 10
createdAt: "2026-12-22T08:44:58Z"
lastCommitAt: "2026-12-29T17:51:15Z"
lastReleaseAt: "2026-12-28T21:28:10Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 87
undervaluedScore: 65
maintainers: ["Mayanknishad9", "A2wkiller", "AkshadGiri"]
openGraphImageUrl: "https://opengraph.githubassets.com/dbf099bdf24c2a5892cd1d781baf16d246f1d9a415487591c715ad643fd4b9da/Mayanknishad9/agentleak"
discussionCount: 0
---

# agentleak

**Find the API keys and passwords your AI coding agent saved to disk, and redact them.**

## Why

Claude Code, Codex, Cursor, Copilot CLI, Gemini CLI and other coding agents save a full transcript of every session in your home folder, including the output of every command they run. When an agent runs `cat .env`, `printenv` or `kubectl config view --raw`, or prints a connection string while debugging, that secret ends up in a plain-text log:

- outside every repository, so `.gitignore`, pre-commit hooks and repository secret scanners never see it;
- inside a home folder that gets synced (OneDrive, iCloud, Dropbox), backed up, copied to new laptops and zipped into bug reports.

agentleak scans those logs, shows which secrets leaked, where and when, and redacts them in place. The first run on the author's own machine found a real database password repeated 16 times in old Claude Code sessions.
