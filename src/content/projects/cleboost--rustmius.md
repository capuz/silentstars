---
repo: "Cleboost/Rustmius"
name: "Rustmius"
description: "Fast, native, open-source SSH client and host manager built in Rust"
readmeQualityOk: true
url: "https://github.com/Cleboost/Rustmius"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 51
forks: 4
openIssues: 1
closedIssues: 12
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-09-10T22:20:36Z"
lastCommitAt: "2026-12-22T12:47:36Z"
lastReleaseAt: "2025-10-01T20:08:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 53
maintainers: ["Cleboost", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d99c86d976f1ff94216e5e117a979edb8b33bf5a2ef25e12fa6db935a2c6223/Cleboost/Rustmius"
---

# 🦀 Rustmius v3

**Rustmius v3** is a fast, native, open-source SSH client and host manager inspired by Termius, rewritten from the ground up in pure Rust using `egui`/`eframe`, `russh`, and `alacritty_terminal`.

---

## ✨ Features

- **Native Pure-Rust SSH (`russh`)**: Supports SSH Agent (`SSH_AUTH_SOCK` & `~/.bitwarden-ssh-agent.sock`), private keys, password auth, and automatic remote OS detection with vector distro badges.
- **High-Performance Terminal (`alacritty_terminal`)**: Full 256-color/truecolor ANSI rendering, mouse selection, smart `Ctrl+C`/Paste, copy-on-select, bright-bold, customizable font size, and native vector Unicode Braille rendering (for `btop` and TUI graphs).
- **Host Manager & `~/.ssh/config` Discovery**: Grid & list views, sorting, quick-connect bar (`ssh user@host -p 2222`), and one-click import of unimported hosts detected from `~/.ssh/config`.
- **End-to-End Encrypted Sync Vault (GitHub Gist)**: Optionally sync your hosts across machines via a private GitHub Gist (`rustmius-vault.enc`) encrypted locally with **AES-256-GCM + Argon2id**, conflict-free merging with deletion tombstones, and optional auto-unlock on startup.
