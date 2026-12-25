---
repo: "jkrumm/ntfy-mac"
name: "ntfy-mac"
description: "Native macOS notifications for your ntfy server."
readmeQualityOk: true
url: "https://github.com/jkrumm/ntfy-mac"
language: "Swift"
languages: ["Swift"]
languagePcts: [93]
topics: ["ai-agents", "cli", "macos", "menu-bar", "notifications", "ntfy", "push-notifications", "swift"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-19T18:36:54Z"
lastCommitAt: "2026-12-25T10:55:24Z"
lastReleaseAt: "2026-03-22T10:41:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 59
maintainers: ["jkrumm", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b288aea32a4f58bd9a12e1dc5a31bd6073fdb1395bf4810073fc6b824e931c1/jkrumm/ntfy-mac"
---

# ntfy-mac

Native macOS notifications for your ntfy server.

[GitHub](https://github.com/jkrumm/ntfy-mac)

Reliable ntfy push messages on your Mac, plus a CLI for scripts and AI agents.

ntfy recommends a browser tab, which loses messages when the browser sleeps. This app keeps the stream open, recovers messages missed offline and drops duplicates.

It is a Swift menu bar app for macOS 15 or later on Apple Silicon, notarized, self-updating and packaged as a Homebrew cask.

AI agents: read [llms.txt](https://github.com/jkrumm/ntfy-mac/blob/HEAD/llms.txt) and run `ntfy-mac schema --json`.

## Why ntfy-mac

ntfy has no native desktop client and recommends a [browser tab (PWA)](https://docs.ntfy.sh/subscribe/pwa/), which loses messages when the browser quits or sleeps.

ntfy-mac keeps the stream open, recovers messages missed offline, drops duplicates, and maps ntfy priorities to sound, interruption level and auto-dismiss. It starts at login once you run `ntfy-mac login-item on`.

## Install

You need an Apple Silicon Mac, macOS 15 or later and a running ntfy server. Install the Homebrew cask:

```bash
brew install --cask jkrumm/tap/ntfy-mac
ntfy-mac setup
```
