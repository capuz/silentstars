---
repo: "frostlogic-ab/oIDE"
name: "oIDE"
description: "oIDE is a desktop app for directing coding agents instead of typing code. Run many Claude Code sessions side by side across all your repos, on the Claude plan you already have."
readmeQualityOk: true
url: "https://github.com/frostlogic-ab/oIDE"
homepage: "https://getoide.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [73]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-26T07:35:23Z"
lastCommitAt: "2026-12-12T18:51:51Z"
lastReleaseAt: "2026-12-01T11:19:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 59
maintainers: ["CGeorges"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe123f140ce3782de21f2f414bcf26b88e253776d5dc5a749fca1706d2b51fc6/frostlogic-ab/oIDE"
---

# oIDE

**Mission Control for coding agents.** oIDE is an open-source desktop app (Electron + TypeScript +
React) that runs many coding agents in parallel, across many projects, in one window: Claude Code
agents, Google Antigravity agents (since 0.12) and OpenAI Codex agents.

Each agent is *your own, unmodified* CLI, launched as a child process in its own git worktree:
- **Claude Code**: the `claude` CLI, driven through its streaming JSON mode.
- **Antigravity**: Google's `agy` CLI, driven over the [Agent Client Protocol](https://agentclientprotocol.com/)
  (`agy acp`). Details and what differs from Claude Code agents: [docs/wiki/pages/antigravity.md](https://github.com/frostlogic-ab/oIDE/blob/HEAD/docs/wiki/pages/antigravity.md).
- **Codex**: OpenAI's `codex` CLI, driven over its own app-server protocol (`codex app-server`). Details and what
  differs: [docs/wiki/pages/codex.md](https://github.com/frostlogic-ab/oIDE/blob/HEAD/docs/wiki/pages/codex.md).

oIDE never sees your Claude, Google or OpenAI credentials and never calls Anthropic's, Google's or OpenAI's model APIs itself:
every model call goes through the CLI you installed and signed in to.
