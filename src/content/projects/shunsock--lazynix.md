---
repo: "shunsock/lazynix"
name: "lazynix"
description: "reproduce environments for all developers"
readmeQualityOk: true
url: "https://github.com/shunsock/lazynix"
homepage: "https://zenn.dev/shundeveloper/articles/6d9a464c4a6bad"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 29
forks: 0
openIssues: 0
closedIssues: 65
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-01-21T16:32:37Z"
lastCommitAt: "2026-12-28T16:14:56Z"
lastReleaseAt: "2026-12-21T07:48:38Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 64
maintainers: ["shunsock", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/17bfbfba1bf438d02c28734845b66e37b5f42bb7a5f3a24a8eb5c1351232c331/shunsock/lazynix"
---

[日本語版 README](https://github.com/shunsock/lazynix/blob/HEAD/README.jp.md)

LazyNix is a DevShell that starts anywhere, independent of each developer's environment.

## Features

### ❄️ Reproducible

LazyNix is powered by [Nix](https://nixos.org). In theory, Nix frees you from [dependency hell](https://en.wikipedia.org/wiki/Dependency_hell).

Unlike with many other systems, you won't hit dependency conflicts **when you add a new dependency** or **when you upgrade an existing one**.

### 🚀 Easy to Start

Nix is a wonderful tool, but functional languages are unfamiliar to many people. With LazyNix, all you write is YAML.

```yaml
devShell:
  allowUnfree: true
  package:
    stable:
      - name: python312
      - name: uv
    unstable: []
    pinned: []
  shellHook:
    - "echo $(python --version) ready!"
    - "echo $(uv --version) ready!"
```

Easy, right?

### 🗑 Easy to Throw Away

Everything LazyNix produces ends up in `flake.nix` and `flake.lock`. Once you want to customize things your own way, throw this tool away and switch to Nix!

## Installation

We **strongly recommend** installing with [Nix](https://nixos.org/).
