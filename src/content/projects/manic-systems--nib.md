---
repo: "manic-systems/nib"
name: "nib"
description: "The best Nix LSP on the face of earth, type-checked by real patriots"
readmeQualityOk: true
url: "https://github.com/manic-systems/nib"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["lsp", "nix"]
stars: 25
forks: 1
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2026-11-23T15:48:06Z"
lastCommitAt: "2026-12-14T10:02:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 14
maintainers: ["faukah", "amaanq"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2805a6228a70f07ec253b8e3e693d7e2aba6a1424cc82eb2360e923e4a4a9b6/manic-systems/nib"
discussionCount: 0
---

> **Warning**
>
> nib is in very early development. Expect breaking changes, false
> positives, and rough edges.

## Try it

Run nib on any Nix file or directory:

```sh
nix run github:manic-systems/nib -- check .
```

Add `--fix` to apply safe fixes in place.

## Install

### Flakes

Add nib to your `flake.nix`.

```nix
inputs.nib.url = "github:manic-systems/nib";
```

If your modules don't already receive `inputs`, bind them with
`outputs = inputs@{ ... }: ...` and pass `specialArgs = { inherit inputs; };`
to `nixosSystem`.

### tack

Run this in your [tack](https://github.com/manic-systems/tack) project.

```sh
tack add nib github:manic-systems/nib
```

Pass `specialArgs.inputs = import ./.tack;` to `nixosSystem`.

### NixOS

With either setup, add nib to your system packages.

```nix
{ inputs, pkgs, ... }:
{
  environment.systemPackages = [ inputs.nib.packages.${pkgs.stdenv.hostPlatform.system}.default ];
}
```
