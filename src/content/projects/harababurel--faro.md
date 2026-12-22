---
repo: "harababurel/faro"
name: "faro"
description: "Unofficial Signal client for the terminal, built for tmux and SSH"
readmeQualityOk: true
url: "https://github.com/harababurel/faro"
homepage: "https://getfaro.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["cli", "end-to-end-encryption", "messaging", "ratatui", "rust", "signal", "signal-client", "signal-messenger", "terminal", "tmux"]
stars: 58
forks: 5
openIssues: 2
closedIssues: 2
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-10-09T10:44:01Z"
lastCommitAt: "2026-12-22T10:41:47Z"
lastReleaseAt: "2026-11-05T10:39:32Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 39
maintainers: ["harababurel", "dependabot[bot]", "dch"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c69c296c53272b88e684a5f8242c0930483ac17d933a4cc35d75ffdd8612f06/harababurel/faro"
fundingLinks: ["GITHUB:https://github.com/harababurel", "LIBERAPAY:https://liberapay.com/harababurel"]
---

# faro

**Signal, in your terminal.** faro is an unofficial, open-source [Signal](https://signal.org) client for people who live in tmux and SSH. It's keyboard-driven, it looks good, and it never freezes.

Website and live demo (no install): **https://getfaro.dev**

> faro is not affiliated with, endorsed by, or supported by Signal Messenger LLC or the Signal Technology Foundation.

## Why faro

- **Never freezes.** Network, decryption and storage run off the UI thread, so typing stays instant while messages flood in.
- **Everything is one keystroke away.** `Ctrl+P` opens one palette for chats, settings, themes, commands and search, and shows the key for each.
- **Made for SSH and tmux.** Copying works over SSH (OSC 52), the unread count shows in the tmux title, read receipts know whether you're looking, and emoji line up even through mosh.
- **The chat features you expect.** Replies, reactions, edits, deletes, forwards, mentions, search across all chats, delivery and read receipts, typing indicators, bell and desktop notifications.
