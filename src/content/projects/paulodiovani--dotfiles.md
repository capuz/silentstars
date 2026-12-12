---
repo: "paulodiovani/dotfiles"
name: "dotfiles"
description: "Just some config files"
readmeQualityOk: true
url: "https://github.com/paulodiovani/dotfiles"
language: "Shell"
languages: ["Shell", "Lua"]
languagePcts: [34, 33]
stars: 19
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2014-10-06T13:26:18Z"
lastCommitAt: "2026-12-12T18:58:11Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 87
undervaluedScore: 52
maintainers: ["paulodiovani"]
openGraphImageUrl: "https://opengraph.githubassets.com/d55eb46ed337bcbce9978507dbc4cca65104a258017d98b3be63336f0ffcf3c2/paulodiovani/dotfiles"
---

# .files

Config files for various programs.

Mostly for `$HOME`

## Fonts

- Source Code Pro
- Nerd Fonts patched fonts

## Package Requirements

### All distros

- ghostty
- asdf-vm
- autojump
- awk
- bat
- fzf
- git
- neovim
- ripgrep
- rsync
- tinty (tinted-theme cli)
- tmux
- worktrunk (git worktree manager)
- zsh

#### WM, UI tools, and launcher

- niri (check [docs/NIRI.md](https://github.com/paulodiovani/dotfiles/blob/HEAD/docs/NIRI.md))
- sway (alternative WM, check [docs/SWAYWM.md](https://github.com/paulodiovani/dotfiles/blob/HEAD/docs/SWAYWM.md))

#### Password Manager

- browserpass
- pass (https://www.passwordstore.org/)
- pinentry-gnome

#### Extra settings

```bash
# configure git
<<EOF > "$HOME/.config/gitconfig.d/index"
[include]
  path = ./user
EOF

git config set --file="$HOME/.config/gitconfig.d/user" user.name "YOUR NAME"
git config set --file="$HOME/.config/gitconfig.d/user" user.email "YOUR EMAIL ADDRESS"

# add more includes to $HOME/.config/gitconfig.d/index if you need
# use [includeIf "gitdir:~/path/to/dir]" for conditional include
#   source: https://git-scm.com/docs/git-config#_includes

# configure tinted-theme
tinty sync
```
