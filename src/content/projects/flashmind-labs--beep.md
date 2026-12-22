---
repo: "flashmind-labs/beep"
name: "beep"
description: "Lightweight ADE build for the future of software. Connect your machines P2P."
readmeQualityOk: true
url: "https://github.com/flashmind-labs/beep"
homepage: "https://beep.flashmind.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [65, 33]
topics: ["ade", "claude-code", "codex", "iroh", "rust"]
stars: 14
forks: 1
openIssues: 153
closedIssues: 1482
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-01T18:08:15Z"
lastCommitAt: "2026-12-22T12:44:51Z"
lastReleaseAt: "2026-11-20T09:32:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 58
maintainers: ["ifdario", "danielcandelamunoz"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3d542ad30b72074e1d2875323832eb73f0bc57f6560f911415482285488d02f/flashmind-labs/beep"
discussionCount: 0
---

Run coding agents on every machine you own, from one desktop or your phone.

## What it does

- **Peer to peer.** Desktops, phones and `beep-node`s form a signed mesh over
  [iroh](https://github.com/n0-computer/iroh): QUIC, encrypted end to end. No
  Beep server, no cloud, no account.
- **Your agents, your subscriptions.** Start Claude Code, Codex and other
  agents on any machine, with that machine's sign-in, files and tools.
- **Projects follow you.** Git commits move between machines; non-Git folders
  sync as files. Coding agent skills can sync too.
- **One board.** Sessions, terminals, reviews, pull requests and issues from
  every machine in one place.
- **Every platform.** A [Tauri](https://tauri.app) app for macOS, Windows and
  Linux, the same app on iOS and Android, and `beep-node` for servers and
  containers.

Read [how Beep works](https://beep.flashmind.com/docs/architecture/) for the
mesh, tickets and sync in detail.

## Build from source

```sh
just run              # desktop app (quit Beep first)
just desktop-build    # build it
just desktop-check    # type checks and tests
```
