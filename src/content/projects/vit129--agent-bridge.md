---
repo: "Vit129/agent-bridge"
name: "agent-bridge"
description: "Claude Code plugin for Google's Antigravity (agy) CLI — job tracking, background execution, code review, and a stop-time review gate for Antigravity workflows. Built from scratch by Vit129."
readmeQualityOk: true
url: "https://github.com/Vit129/agent-bridge"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
topics: ["agy", "antigravity", "antigravity-ide", "claude-code", "claude-code-plugin", "google-antigravity", "google-agy"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-05-27T13:42:32Z"
lastCommitAt: "2026-11-28T12:06:03Z"
lastReleaseAt: "2026-11-24T12:57:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 60
maintainers: ["Vit129"]
openGraphImageUrl: "https://opengraph.githubassets.com/9310aef2fcf9109384713caa564d35bdc44d8d5d96f906941ff484af9801e109/Vit129/agent-bridge"
---

# agent-bridge

> Unofficial community project. Not affiliated with, sponsored or endorsed by Google. "Antigravity" and "Google" are trademarks of Google LLC.

A Claude Code plugin that integrates **Google's Antigravity (agy) CLI** and **Antigravity IDE** developer tools into Claude Code.

This companion extension provides full job tracking, background execution, code review, and a session-aware stop-time review gate for **Google Antigravity** workflows.
The same plugin tree also installs into OpenAI Codex CLI (see [Codex](#codex)); it replaces the separate `agy-plugin-codex` repository, which is no longer developed.

## Prerequisites

The Antigravity CLI must be installed and authenticated before using this plugin.

1. **Install agy CLI:**

   **Mac/Linux:**
   ```bash
   curl -fsSL https://antigravity.google/cli/install.sh | bash
   ```

   **Windows PowerShell:**
   ```powershell
   irm https://antigravity.google/cli/install.ps1 | iex
   ```

   **Windows CMD:**
   ```cmd
   curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd
   ```

2. **Authenticate with your Google account:**
   ```bash
   agy auth
   ```
