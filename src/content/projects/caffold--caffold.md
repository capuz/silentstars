---
repo: "caffold/caffold"
name: "caffold"
description: "Self-hosted workspace for running multiple coding agents, accessible from desktop, foldable, tablet, and phone."
readmeQualityOk: true
url: "https://github.com/caffold/caffold"
homepage: "https://caffold.dev"
language: "Rust"
languages: ["Rust", "JavaScript", "TypeScript"]
languagePcts: [43, 30, 24]
stars: 24
forks: 2
openIssues: 40
closedIssues: 111
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-07-03T08:32:23Z"
lastCommitAt: "2026-12-31T10:30:18Z"
lastReleaseAt: "2026-12-27T12:03:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 94
undervaluedScore: 50
maintainers: ["panarch", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/84e45f4a289aa8c14f0aef201a71e506990d51161dde93e6717a456baff263f9/caffold/caffold"
---

# Caffold

Caffold is a self-hosted workspace for coding agents. You can plan a feature
with a Bot, delegate implementation and review to different agents, and
follow their progress on a shared board.

Agents run on your Mac or Linux machine and keep working when you close the
browser. The same conversations, approval requests, files, and diffs are
available on your desktop, phone, foldable, or tablet.

[caffold.dev](https://caffold.dev/) · [Quick start](#quick-start) · [How it works](#how-it-works) · [User manual](https://caffold.dev/en/docs/)

_Bots share a workspace board where they organize issues, link Tasks, and
track progress. You can talk to a Bot without leaving the board._

## Quick start

Caffold runs on the machine that holds your repositories. It needs Git and
at least one [supported agent](#native-agents) installed and signed in on
that machine.

### macOS

On an Apple silicon Mac running macOS 14 or later, Caffold is available
through Homebrew.

```sh
brew install --cask panarch/tap/caffold
```

After installation, launch **Caffold Server** from Applications. Its menu
bar icon has an **Open Caffold** option.
