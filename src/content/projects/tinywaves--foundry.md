---
repo: "tinywaves/foundry"
name: "foundry"
description: "Foundry is an AI-native local developer runtime for managing Skills, MCP Servers, Prompts, model Providers, and local agent Runtimes. It provides a CLI-managed web interface that runs entirely on the user's machine."
readmeQualityOk: true
url: "https://github.com/tinywaves/foundry"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["agent", "ai", "cli", "claude-code", "codex", "provider", "runtime"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2021-04-25T12:32:25Z"
lastCommitAt: "2026-12-05T19:40:45Z"
lastReleaseAt: "2026-07-31T08:45:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 71
maintainers: ["tinywaves"]
openGraphImageUrl: "https://opengraph.githubassets.com/c629c26bb03a2b9a1f7afa9dcc858ce220a964e33c862e8f560efc5dd4117ed2/tinywaves/foundry"
---

# Foundry

Foundry is a local personal workbench distributed as a CLI with a bundled Web UI.
People and agents can use the CLI to manage instructions and settings, export or
import encrypted backups, and install the bundled Foundry Skill.

## Current scope

The current Web UI implements Instructions, Skills, and Settings. The CLI exposes
`instructions`, `agents`, `skills`, and `settings` business command groups. Instructions
supports creating, editing, deleting, and listing Markdown instruction files
from the Web UI or CLI, and the Web page and CLI assign them to ChatGPT and
Claude Code.
Settings covers appearance, language and region, and Advanced actions, including
encrypted backups and bundled Skill installation. The main layout and sidebar
remain available, with placeholder routes for features not implemented yet. The
root route opens Dashboard; opening Settings without a category shows Appearance.
