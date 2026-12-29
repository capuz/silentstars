---
repo: "jdx/jdix"
name: "jdix"
description: "An MIT-licensed reimplementation of Nix in Rust — evaluator, store, and builder. No daemon, no /nix, no Nix required."
readmeQualityOk: true
url: "https://github.com/jdx/jdix"
homepage: "https://jdix.jdx.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 285
forks: 3
openIssues: 1
closedIssues: 87
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-16T19:00:54Z"
lastCommitAt: "2026-12-29T17:29:52Z"
lastReleaseAt: "2026-12-25T03:51:47Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 32
maintainers: ["jdx"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb35341aa4bb89b24aac2824f292396c4a00cb92a8fbbfae01a31cff4d1de6c4/jdx/jdix"
fundingLinks: ["GITHUB:https://github.com/jdx", "CUSTOM:https://jdx.dev"]
discussionCount: 0
---

# jdix

Run tools from [nixpkgs](https://github.com/NixOS/nixpkgs), enter development shells and build Nix flakes on Linux and Apple Silicon macOS. jdix implements Nix in Rust and keeps packages under `~/.jdix` by default. You don't need to install Nix, start a daemon or create `/nix`.

[Getting started](https://jdix.jdx.dev/getting-started) · [Your first flake](https://jdix.jdx.dev/guides/first-flake) · [CLI reference](https://jdix.jdx.dev/cli/) · [Security](https://jdix.jdx.dev/architecture/security) · [Rust API](https://jdix.jdx.dev/reference/rust-api)

## Install

With mise 2026.12.15 or later, install the CLI and try a package.

```sh
mise use -g jdix
jdix run nixpkgs#jq -- --version
```

Alternatively, run `cargo install jdix` or download a [release binary](https://github.com/jdx/jdix/releases). See [installation](https://jdix.jdx.dev/installation) for platform and sandbox requirements.

## Work with a flake

In a checkout with `flake.nix` and `flake.lock`, run `jdix info` to inspect the inputs and `jdix ls` to list the outputs. Choose a command that matches what the project provides.
