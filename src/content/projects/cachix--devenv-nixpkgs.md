---
repo: "cachix/devenv-nixpkgs"
name: "devenv-nixpkgs"
description: "Tested nixpkgs pins that work with devenv"
readmeQualityOk: true
url: "https://github.com/cachix/devenv-nixpkgs"
language: "Python"
languages: ["Python", "Nix"]
languagePcts: [74, 25]
stars: 26
forks: 8
openIssues: 1
closedIssues: 14
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2024-03-03T11:51:40Z"
lastCommitAt: "2026-12-08T13:43:32Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 64
maintainers: ["sandydoo", "actions-user", "domenkozar"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca7739079afbdc8b9e1fde8671eb3da5e6c0bf1b82966d24bb504da44b3a209c/cachix/devenv-nixpkgs"
---

# devenv-nixpkgs

Battle-tested [nixpkgs](https://github.com/NixOS/nixpkgs) using [devenv](https://devenv.sh/)'s extensive testing infrastructure.

Currently, the only supported release is [rolling](https://github.com/cachix/devenv-nixpkgs/tree/rolling).

Main tracks [nixpkgs-unstable](https://github.com/NixOS/nixpkgs/tree/nixpkgs-unstable)
plus any patches that improve the integrations and services offered by [devenv](https://github.com/cachix/devenv).
Rolling contains snapshots promoted from main.

## Usage

In your `devenv.yaml`:

```yaml
inputs:
  nixpkgs:
    url: github:cachix/devenv-nixpkgs/rolling
    flake: false
```

## Patches

Patches are defined in [`patches/default.nix`](https://github.com/cachix/devenv-nixpkgs/blob/HEAD/patches/default.nix) with two categories:

- **upstream**: Patches from nixpkgs PRs or unreleased fixes
- **local**: Patches not yet submitted upstream

### Adding an Upstream Patch

Download the PR patch and commit it as a local file:

```bash
curl -L https://github.com/NixOS/nixpkgs/pull/12345.patch -o patches/fix-python-darwin.patch
```

Then add it to `patches/default.nix`:

```nix
upstream = [
  ./fix-python-darwin.patch
];
```
