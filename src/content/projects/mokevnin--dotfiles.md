---
repo: "mokevnin/dotfiles"
name: "dotfiles"
description: "using vim"
readmeQualityOk: true
url: "https://github.com/mokevnin/dotfiles"
homepage: "http://guides.hexlet.io/vim/"
language: "Lua"
languages: ["Lua", "Shell"]
languagePcts: [59, 36]
topics: ["vim", "dotfiles", "nvim", "tmux"]
stars: 449
forks: 72
openIssues: 0
closedIssues: 11
watchers: 29
contributors: 22
recentReleases: 0
createdAt: "2014-06-13T06:08:12Z"
lastCommitAt: "2026-12-29T17:49:15Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 38
maintainers: ["mokevnin", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7c2260613e71130965124ad9d9699122eb0d73b52ce2412e65c82ff264d73c5/mokevnin/dotfiles"
---

# dotfiles

The whole machine is described declaratively in a single file — [`mise.toml`](https://github.com/mokevnin/dotfiles/blob/HEAD/mise.toml), a symlink to [`home/.config/mise/config.toml`](https://github.com/mokevnin/dotfiles/blob/HEAD/home/.config/mise/config.toml). Everything that lands in `$HOME` lives under `home/` at the path it has there; the repo root holds only what belongs to the repo itself.
macOS only.
The oldest mise that works is `min_version` in that file.
It is applied by [`mise bootstrap`](https://mise.jdx.dev/bootstrap.html): system
packages, git repos, dotfile symlinks, login shell and tools.

## A new mac, from scratch

Five steps. You will be asked for a password twice — that is normal, it is
spelled out below where.

### 1. Xcode Command Line Tools

On a clean macOS `git` and `make` are stubs, so the very first command pops up
the GUI installer. Better to launch it up front and wait:

```sh
xcode-select --install
```
