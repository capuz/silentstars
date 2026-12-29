---
repo: "fischsil/worki"
name: "worki"
description: "Native app for macOS and Linux that runs Claude Code, Codex, Antigravity and Grok in parallel, each in its own git worktree and its own sandbox: a separate user, Docker Sandboxes, Docker, Podman or Apple containers."
readmeQualityOk: true
url: "https://github.com/fischsil/worki"
homepage: "https://fischsil.github.io/worki/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [60, 36]
topics: ["ai-agents", "claude-code", "codex", "coding-agents", "developer-tools", "docker", "git-worktree", "macos", "podman", "sandbox"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-09T11:36:56Z"
lastCommitAt: "2026-12-29T22:52:37Z"
lastReleaseAt: "2026-11-11T16:02:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 61
maintainers: ["fischsil", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1451288805/07d48263-af41-4fd6-b500-7eec64494fae"
discussionCount: 0
---

On macOS, install with [Homebrew](https://brew.sh), or download the DMG from the
[latest release](https://github.com/fischsil/worki/releases/latest). On Linux, download the deb, rpm
or AppImage from the same release.

```bash
brew tap fischsil/tap
brew trust fischsil/tap
brew install --cask worki
```

Coding agents work best when you let them run on their own. That's exactly when you don't want
them near your SSH keys, your browser profile or your other repositories. worki is a native app
for macOS and Linux that gives every task its own git worktree, isolated from the rest of your
computer, and shows all your agents side by side.

## Every agent, side by side

- **Claude Code, Codex, Antigravity, Grok and OpenCode** (version 2 or later) run in any
  isolation, as a chat or in their terminal. Any other command-line agent runs in a terminal.
- **Agents hand each other tasks.** Tell Claude to "have Codex review this", and it does, through
  a `run_agent` tool from worki's own MCP server. The task runs in the target worktree's
  isolation, and another project lets agents in only if you allow it.
