---
repo: "danieljaouen/lepton"
name: "lepton"
description: "Lepton is a fully-functioning Unix-like OS whose userland is entirely Elixir.  Made With Claude."
readmeQualityOk: true
url: "https://github.com/danieljaouen/lepton"
homepage: "https://trylepton.app"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [99]
stars: 15
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-17T00:04:59Z"
lastCommitAt: "2026-12-18T05:46:48Z"
status: "thriving"
tags: []
healthScore: 70
undervaluedScore: 36
maintainers: ["github-actions[bot]", "danieljaouen"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7d5a922948b515e82075feb95558e1f82d2da32e781d9f82c27a9a88a19ff8d/danieljaouen/lepton"
---

# Lepton OS

A Unix-like operating system for aarch64 whose entire userland (init, drivers
loading, networking, terminals, shell, coreutils, editor, multiplexer, git,
GitHub CLI, test runner) is written in Elixir and runs on the BEAM as PID 1.
It boots from a UEFI ISO in UTM or QEMU and is configured by **your dotfiles**:
Spacemacs keybindings, tmux key tables, git aliases, zsh aliases and the
starship prompt are read from the files themselves, not re-typed.

```
 ┌──────────────────────────────────────────────────────────────────────┐
 │  Elixir (this repo)                                                  │
 │   lsh · coreutils · le (Spacemacs) · tmux · git · gh · www · svc     │
 │   TTY/line discipline · VT emulator · netlink + DHCP · init (PID 1)  │
 ├──────────────────────────────────────────────────────────────────────┤
 │  Erlang/OTP 29 runtime (ERTS, kernel, stdlib, ssl, crypto, inets)    │
 ├──────────────────────────────────────────────────────────────────────┤
 │  Linux kernel (Alpine linux-lts; Asahi on Macs) · glibc · GRUB (UEFI) │
 └──────────────────────────────────────────────────────────────────────┘
```
