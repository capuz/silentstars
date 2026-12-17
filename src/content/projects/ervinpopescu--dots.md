---
repo: "ervinpopescu/dots"
name: "dots"
description: "there's no place like ~"
readmeQualityOk: true
url: "https://github.com/ervinpopescu/dots"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [48, 23]
topics: ["dotfiles", "linux", "lua", "neovim", "python", "qtile", "qtile-config", "zsh"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-06-22T16:02:40Z"
lastCommitAt: "2026-12-17T11:27:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 64
maintainers: ["ervinpopescu"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb31babc9b2dbc284fd6df097e92faf25bf06be117d5fea2b085d4cb360c8755/ervinpopescu/dots"
---

# Home, sweet home

```text
       ██              ██
  ▄███▄██   ▄████▄   ███████   ▄▄█████▄
 ██▀  ▀██  ██▀  ▀██    ██      ██▄▄▄▄ ▀
 ██    ██  ██    ██    ██       ▀▀▀▀██▄
 ▀██▄▄███  ▀██▄▄██▀    ██▄▄▄   █▄▄▄▄▄██
   ▀▀▀ ▀▀    ▀▀▀▀       ▀▀▀▀    ▀▀▀▀▀▀
```

Cross-platform configuration for five machine profiles: `lenovo`, `cloudtop`,
`macbook`, `hp`, and `aslan` (the legacy `hetzner` profile name). Cloudtop uses
`ervinadrian` as its username and reads the invoking account's existing `$HOME`
under `--impure`; it does not assume or create `/home/ervin`.
Managed with Nix, Home Manager, and nix-darwin in a single flake.

**Stack:** Qtile · Zsh · Neovim (LazyVim) · Alacritty · Catppuccin Mocha

---

## Install

Bootstrap a machine in one command (installs Nix if missing, enables flakes,
clones to `~/src/dots`, then builds and previews this host's profile without
activating anything). Interactive `./nix/bootstrap.sh` or `just plan` runs
prompt for Root (`/nix`) vs Rootless (`~/.local/share/nix-rootless`) when Nix is
missing; non-interactive/piped runs pass `--root` (persistent `/nix`, supports
`--apply`) or `--rootless` (no-sudo Linux previews):
