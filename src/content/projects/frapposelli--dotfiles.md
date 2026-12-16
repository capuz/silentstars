---
repo: "frapposelli/dotfiles"
name: "dotfiles"
description: "my . files"
readmeQualityOk: true
url: "https://github.com/frapposelli/dotfiles"
language: "Vim Script"
languages: ["Vim Script"]
languagePcts: [78]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2013-06-28T07:53:22Z"
lastCommitAt: "2026-12-16T16:42:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 48
maintainers: ["frapposelli"]
openGraphImageUrl: "https://opengraph.githubassets.com/7261a3995a1a0ff2068b0ef900cf98b71e557957b32562b7276c8458982f9faa/frapposelli/dotfiles"
---

# my .dotfiles

What I use on my machine, managed with [thoughtbot/rcm](https://github.com/thoughtbot/rcm). Look around, borrow what's useful, fork it if you like; I don't take PRs.

These are personal and macOS (Apple silicon) first. Read before running anything: the setup script uses `sudo`, changes your login shell to fish and installs a lot of Homebrew packages. Files that are mine alone (`gitconfig`, `tag-ssh/`, the signing key it expects) should be replaced, not reused.

## Quickstart (macOS)

```sh
curl -fsSL https://raw.githubusercontent.com/frapposelli/dotfiles/master/setup/mac.sh | bash
```

[`setup/mac.sh`](https://github.com/frapposelli/dotfiles/blob/HEAD/setup/mac.sh) installs Homebrew, fish and rcm, clones this repo to `~/.dotfiles`, runs `rcup`, installs [`tag-mac/Brewfile`](https://github.com/frapposelli/dotfiles/blob/HEAD/tag-mac/Brewfile), the fish plugins in `fish_plugins` (bobthefish; fisher itself comes from the Brewfile) and the tool versions in `tag-fish/config/mise/config.toml` (mise: node, ruby). Read it first.
