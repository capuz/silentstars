---
repo: "erictran308/tuigram"
name: "tuigram"
description: "Telegram client for the terminal (TUI) with vim keys, inline photos, reactions and search. Rust + TDLib."
readmeQualityOk: true
url: "https://github.com/erictran308/tuigram"
homepage: "https://crates.io/crates/tuigram-cli"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["catpuccin", "chat-client", "cli", "command-line", "cross-platform", "messenger", "ratatui", "rust", "rust-cli", "tdlib"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-03T04:59:02Z"
lastCommitAt: "2026-12-22T08:55:26Z"
lastReleaseAt: "2026-10-08T04:19:25Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 73
maintainers: ["ericvndev", "ldhnam", "erictran308"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1402680055/a8a1f1b7-8d4c-4ee1-a5dd-c125df81f692"
---

# tuigram

**Telegram at the speed of your keyboard.**

A terminal Telegram client (TUI) with vim keys, inline photos, reactions and search across your whole history.<br>
Written in Rust on [TDLib](https://github.com/tdlib/td), the library behind Telegram's own apps.

**[Download for macOS, Linux or Windows](#get-started)** and log in. Nothing to set up.<br>
With Rust: `cargo binstall tuigram-cli` gets the same ready-made app.

---

## Why tuigram

- **Your real account, not a bot.** Log in by scanning a QR code with Telegram on your phone, or with your phone number and the code Telegram sends, plus your two-step password if you have one, just like the official apps.
- **Vim all the way.** Normal mode to move around (`j`/`k`, `gg`/`G`, `Ctrl-d`/`Ctrl-u`), `i` to write, `Esc` to stop. Your hands never leave the keyboard.
- **Secret chats.** `:secret` starts an end-to-end encrypted chat with someone, kept only on this computer and their device. `:timer` makes messages self-destruct, with a 🔥 countdown beside them, and `:key` shows the key's picture to compare with theirs. [More below](#secret-chats).
