---
repo: "pierre-borckmans/clove"
name: "clove"
description: "Copy-on-write git worktrees with dependencies already installed"
readmeQualityOk: true
url: "https://github.com/pierre-borckmans/clove"
homepage: "https://clove.fast"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [68, 29]
topics: ["ai-agents", "apfs", "btrfs", "claude-code", "cli", "coding-agents", "copy-on-write", "developer-tools", "git-worktree", "monorepo"]
stars: 37
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-25T11:30:06Z"
lastCommitAt: "2026-11-29T12:28:12Z"
lastReleaseAt: "2026-11-25T18:56:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 36
maintainers: ["pierre-borckmans", "championswimmer"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a570b1c0eee9641cb673870563815cc9aa4bea99fd7676e5002fb215e9af9bf/pierre-borckmans/clove"
---

# clove

A ready git worktree in ~1s, with `node_modules`, the dev shell and every other ignored file already there.

```
$ clove new feat/login
+ feat/login
  ✓ clone image              0.00s
  ✓ mount                    0.70s
  ✓ checkout                 0.21s
  ✓ setup mise-trust         0.02s
  ✓ setup direnv-allow       0.02s
  · setup direnv             unchanged since golden
  · setup pnpm               unchanged since golden

● feat-login ready in 1.0s ~/src/mono.clove/feat-login/mono
```

| On a ~35k-file monorepo | `git worktree add` + setup | `clove new` |
|---|---|---|
| Time to a usable checkout | ~70s | ~1s |
| New disk per worktree | a few GB | ~6 MB |

## Install

The CLI and terminal UI, on macOS and Linux:

```
brew install pierre-borckmans/tap/clove
clove shell-init --install       # cd into new clones, completions (zsh, bash, fish)
```

The desktop app, on macOS, with a menu-bar popover:

```
brew install --cask pierre-borckmans/tap/clove-app
```

On Linux (x86_64 and arm64), a `.deb` and an AppImage are on the [releases page](https://github.com/pierre-borckmans/clove/releases). It runs the CLI for the background service, so install that too.
