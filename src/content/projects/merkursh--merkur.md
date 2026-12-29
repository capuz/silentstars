---
repo: "merkursh/merkur"
name: "merkur"
description: "A terminal for your remote machines that runs in the browser. Local echo gated by the shell, loss-tolerant QUIC display, post-quantum end-to-end keys, WebGPU rendering, nothing to install."
readmeQualityOk: true
url: "https://github.com/merkursh/merkur"
homepage: "https://merkur.sh"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [49, 46]
topics: ["browser-terminal", "bun", "claude-code", "mosh", "neovim", "post-quantum-cryptography", "pwa", "quic", "remote-terminal", "rust"]
stars: 15
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-01T21:54:37Z"
lastCommitAt: "2026-12-29T11:18:23Z"
lastReleaseAt: "2026-12-13T20:00:34Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 53
maintainers: ["ph1losof", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/13d14c14ae08371e9702125a91e5f81ed63038e9606af1f117d059c02db5597d/merkursh/merkur"
---

# Merkur

Merkur is a terminal for your remote machines that runs in the browser. Link a workstation or a
server once, then open it from any laptop or phone and work in Neovim, tmux, Claude Code or Codex
as you would at the desk.

[Try Merkur](https://app.merkur.sh) · [Website](https://merkur.sh) · [Quickstart](#quickstart) ·
[How it's different](#how-merkur-is-different) · [How it works](#how-it-works) ·
[Documentation](#documentation)

Claude Code and Neovim in tmux on a remote Linux machine, from a desktop browser and from a phone.

Created and maintained by [@ph1losof](https://github.com/ph1losof), with AI coding agents (Claude
Code, Codex) writing most of the code. The design is mine, and a few choices were made just
because the technology was shiny, like WebTransport and WebGPU. They work, so they stayed.

## Quickstart

You need a Mac or Linux machine to reach and a [supported browser](#requirements).

1. **[Open Merkur](https://app.merkur.sh)**, create an account, and choose **Add a machine**.
2. **Paste the command it shows** into a shell on that machine. It installs the daemon and prints
   an approval link and a QR code.
