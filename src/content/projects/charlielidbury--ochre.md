---
repo: "charlielidbury/ochre"
name: "ochre"
description: "A systems theorem prover"
readmeQualityOk: true
url: "https://github.com/charlielidbury/ochre"
homepage: "https://charlielidbury.com/ochre"
language: "Lean"
languages: ["Lean"]
languagePcts: [55]
stars: 17
forks: 0
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2023-01-14T19:04:28Z"
lastCommitAt: "2026-11-30T12:35:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 55
maintainers: ["charlielidbury"]
openGraphImageUrl: "https://opengraph.githubassets.com/196efc95ada4d4d062d7c6345e0c219ff801c4f84ce15c317960fa328552873b/charlielidbury/ochre"
---

# Ochre
_A systems theorem prover_

Watch this space.

## Building

This repo is built with [Nix](https://nixos.org) (flakes enabled).

```bash
# Build the Rust compiler
nix build .#compiler

# Build / type-check the Och Lean formalisation
nix build .#och-lean

# Build everything and run checks
nix flake check
```

## Development

Drop into a shell with every toolchain pinned (Rust nightly, Lean 4
matching `lean/lean-toolchain`, Agda + stdlib, OCaml/dune):

```bash
nix develop
```

Inside the shell the usual tools work directly:

```bash
cd lean && lake build       # Lean
cd compiler && cargo build  # Rust
```

If you don't have flakes enabled, add
`--extra-experimental-features 'nix-command flakes'` to each `nix` invocation.
