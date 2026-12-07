---
repo: "bellini666/dotfiles"
name: "dotfiles"
description: "My dotfiles"
readmeQualityOk: true
url: "https://github.com/bellini666/dotfiles"
language: "Python"
languages: ["Python"]
languagePcts: [74]
topics: ["bash", "vim", "zsh", "dotfiles", "neovim"]
stars: 17
forks: 1
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2020-10-27T15:23:04Z"
lastCommitAt: "2026-12-07T12:29:23Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 67
undervaluedScore: 49
maintainers: ["bellini666"]
openGraphImageUrl: "https://opengraph.githubassets.com/75adf26e933c888a703d1fa65efbc10a6e0c18f73734e771f1f1107b493763a9/bellini666/dotfiles"
---

# My personal dotfiles

Feel free to take a look and steal some parts/ideas.

Open an issue if you have any questions, really happy to help the community :)

## Install

```sh
curl https://mise.run | sh
export PATH="$HOME/.local/bin:$PATH"
MISE_AUTO_ENV=1 mise bootstrap --from https://github.com/bellini666/dotfiles.git --from-dir ~/.dotfiles --yes --force-dotfiles
git -C ~/.dotfiles remote set-url origin git@github.com:bellini666/dotfiles.git
```

Run `bootstrap` from a new shell to update everything. It passes its arguments to `mise bootstrap`, for example `bootstrap --only tools`.
