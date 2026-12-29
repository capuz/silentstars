---
repo: "Mayanknishad9/agentleak"
name: "agentleak"
description: "Find the API keys your AI coding agent saved to disk, and wipe them. Scans Claude Code, Codex, Copilot CLI, Gemini CLI and more. Go CLI, dashboard and Claude Code plugin."
readmeQualityOk: true
url: "https://github.com/Mayanknishad9/agentleak"
homepage: "https://mayanknishad9.github.io/agentleak/"
language: "Go"
languages: ["Go"]
languagePcts: [76]
topics: ["ai-agents", "claude-code", "codex", "devsecops", "golang", "secret-scanning", "secrets", "security", "ai-security", "cli"]
stars: 13
forks: 16
openIssues: 29
closedIssues: 20
watchers: 0
contributors: 14
recentReleases: 10
createdAt: "2026-12-22T08:44:58Z"
lastCommitAt: "2026-12-29T10:25:52Z"
lastReleaseAt: "2026-12-28T21:28:10Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 84
undervaluedScore: 65
maintainers: ["Mayanknishad9", "A2wkiller", "ishannkc"]
openGraphImageUrl: "https://opengraph.githubassets.com/2fc8d537c55fec43abae6e6c192d586451712334e95e3ff7378985e14327f1ef/Mayanknishad9/agentleak"
discussionCount: 0
---

# agentleak

**Find the API keys and passwords your AI coding agent saved to disk, and redact them.**

## Why

Claude Code, Codex, Cursor, Copilot CLI, Gemini CLI and other coding agents save a full transcript of every session in your home folder, including the output of every command they run. When an agent runs `cat .env`, `printenv` or `kubectl config view --raw`, or prints a connection string while debugging, that secret ends up in a plain-text log:

- outside every repository, so `.gitignore`, pre-commit hooks and repository secret scanners never see it;
- inside a home folder that gets synced (OneDrive, iCloud, Dropbox), backed up, copied to new laptops and zipped into bug reports.

agentleak scans those logs, shows which secrets leaked, where and when, and redacts them in place. The first run on the author's own machine found a real database password repeated 16 times in old Claude Code sessions.
