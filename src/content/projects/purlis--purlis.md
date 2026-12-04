---
repo: "purlis/purlis"
name: "purlis"
description: "Git-native control plane for agentic development where engineers and coding agents work together, at scale."
readmeQualityOk: true
url: "https://github.com/purlis/purlis"
homepage: "https://purlis.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [72, 26]
stars: 12
forks: 2
openIssues: 1646
closedIssues: 3520
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-09-17T12:49:42Z"
lastCommitAt: "2026-12-04T18:47:44Z"
lastReleaseAt: "2026-11-10T15:56:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 57
maintainers: ["diazoxide", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6645fd730ebcd4dcd0b4869870709e2806dc696cd7ad03d3a09c765b21d3178/purlis/purlis"
discussionCount: 0
---

# purlis

**Run many coding-agent chats in parallel, across workspaces and repos, and always know which
one needs you.**

purlis is a desktop app for people who work with coding agents all day. Claude Code, Codex and
opencode chats run side by side, each in the workspace and repo it works on. Every chat is listed in
the sidebar, and you split the window to watch several at once. The window tells you which chat is
waiting for you, so you stop checking terminals.

Everything purlis knows is in a git repository you own: your workspaces, the roles your agents
play, and what earlier chats learned. A new chat starts already knowing what the last one
learned. purlis is a Tauri app with a Rust core and a React window.
