---
repo: "celestiaorg/recur"
name: "recur"
description: "Run coding agents on your own repositories. Each task gets a git worktree, an agent of your choice, and a place to review the diff and merge it back. Native Rust/GPUI for macOS and Linux."
readmeQualityOk: true
url: "https://github.com/celestiaorg/recur"
homepage: "https://recur.build/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 8
forks: 2
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 20
recentReleases: 10
createdAt: "2026-10-07T14:55:01Z"
lastCommitAt: "2026-12-12T17:58:12Z"
lastReleaseAt: "2026-11-14T09:37:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 64
maintainers: ["mycodecrafting", "jcstein"]
openGraphImageUrl: "https://opengraph.githubassets.com/e262af96b4e9f3964aafb0d9752eaeb1bbe21c2fed500197e3ab76a81d66648f/celestiaorg/recur"
---

# Recur

Recur is a desktop app for running coding agents on your own repositories. Each task gets an isolated git worktree, an agent of your choice, and a place to read the diff, review the result, and merge it back.

Recur is a native Rust app built on [GPUI](https://www.gpui.rs/). It runs on macOS and Linux.

## What it does

- **Workspaces.** Every workspace is a git worktree on its own branch. Agents work in isolation, and you land their commits when you are satisfied.
- **Chats.** Run as many chats as you like at once, across workspaces or side by side in the same one. Each chat picks its own agent and one of five modes: Ask (read-only Q&A), Plan (read-only, produces a plan), Review (read-only, reports findings), Agent (read and edit), or Autopilot (runs a workflow in the chat).
- **Workflows.** In Autopilot mode, a chat hands the task to a team of specialist agents instead of one. A workflow is a graph of phases where work comes back until it clears your bar, each phase run by a role with its own prompt and tools. The shipped workflows plan, implement, review, fix, and open a PR, but a workflow can be any shape you declare. See [Workflows](#workflows) below.
