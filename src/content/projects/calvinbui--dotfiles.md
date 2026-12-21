---
repo: "calvinbui/dotfiles"
name: "dotfiles"
description: "🟠  dotfiles for macOS, Linux and Windows"
readmeQualityOk: true
url: "https://github.com/calvinbui/dotfiles"
language: "Shell"
languages: ["Shell"]
languagePcts: [78]
topics: ["hacktoberfest"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2018-11-25T02:39:38Z"
lastCommitAt: "2026-12-21T14:39:49Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 66
maintainers: ["calvinbui"]
openGraphImageUrl: "https://opengraph.githubassets.com/794d833418826fd404240bd175a3bde1192c46d9ca41293fc0a26f4bf186781a/calvinbui/dotfiles"
fundingLinks: ["GITHUB:https://github.com/calvinbui"]
---

# dotfiles

Shared and machine-specific dotfiles, linked into `~` with
[GNU Stow](https://www.gnu.org/software/stow/). The checkout can live anywhere.

```text
symlinks/   Stow packages: shared tools plus macos/linux/windows platform additions
profiles/   explicit package selections for each machine
scripts/    opt-in setup and linking scripts (nothing runs automatically)
tests/      configuration checks, using temporary home directories
Brewfile    snapshot of installed macOS Homebrew packages
AGENTS.md   rules for AI-assisted maintenance
```

## Choose what each machine shares

- `profiles/macbook`: the existing Mac tools, plus the `macos` package.
- `profiles/wsl-desktop`: an Arch Linux/WSL baseline, plus the `linux` package.
  OpenCode uses the Linux config (with the MCP servers) and shared instructions. Neovim uses the
  same config as the Mac (Arch's `neovim` is new enough for `vim.pack`).

Profiles are plain text: one package per line, with blank lines and `#` comments
allowed. Create another profile when a computer needs a different selection.
Do **not** stow every package: `macos` and `linux` are alternatives.
