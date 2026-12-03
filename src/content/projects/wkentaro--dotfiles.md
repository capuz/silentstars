---
repo: "wkentaro/dotfiles"
name: "dotfiles"
description: "My dotfiles."
readmeQualityOk: true
url: "https://github.com/wkentaro/dotfiles"
language: "Python"
languages: ["Python", "Shell", "Lua"]
languagePcts: [49, 31, 20]
topics: ["dotfiles"]
stars: 34
forks: 6
openIssues: 2
closedIssues: 2
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2014-06-18T16:55:40Z"
lastCommitAt: "2026-12-03T02:56:38Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 90
undervaluedScore: 53
maintainers: ["wkentaro"]
openGraphImageUrl: "https://opengraph.githubassets.com/e638c4a28217837a743582523f334ad5db6f8ca95655f10a90198502ec77dfea/wkentaro/dotfiles"
---

dotfiles

  My dotfiles.

## Usage

```bash
INSTALL_DIR=~/ghq/github.com/wkentaro/dotfiles  # you can change this location
git clone --recursive https://github.com/wkentaro/dotfiles.git $INSTALL_DIR && cd $INSTALL_DIR
make install
```

### Windows

`make install` is Unix-only. On Windows, install the dependencies and link
the cross-platform files by hand (symlinks need Developer Mode or admin):

```powershell
winget install dandavison.delta GitHub.cli jqlang.jq
gh auth login

$repo = "$HOME\ghq\github.com\wkentaro\dotfiles"
New-Item -ItemType Directory -Force "$HOME\.claude\hooks", "$HOME\.claude\rules" | Out-Null
@{
  'gitconfig' = '.gitconfig'
  'claude\settings.json' = '.claude\settings.json'
  'claude\keybindings.json' = '.claude\keybindings.json'
  'claude\statusline-command.sh' = '.claude\statusline-command.sh'
  'claude\hooks\herdr-tab-name.sh' = '.claude\hooks\herdr-tab-name.sh'
  'claude\rules\pstack-models.md' = '.claude\rules\pstack-models.md'
}.GetEnumerator() | ForEach-Object {
  New-Item -ItemType SymbolicLink -Path "$HOME\$($_.Value)" -Target "$repo\$($_.Key)"
}
```
