---
repo: "rbelem/devbox-global"
name: "devbox-global"
description: "Personal devbox environment kept as a package set: 59 Nix derivations, pinned inputs, and the tooling to vet and update them."
readmeQualityOk: true
url: "https://github.com/rbelem/devbox-global"
language: "Nix"
languages: ["Nix", "Shell"]
languagePcts: [43, 40]
topics: ["devbox", "dotfiles", "jetify", "linux", "nix", "nixpkgs", "packaging", "reproducible-builds"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-04-19T00:30:29Z"
lastCommitAt: "2026-12-27T12:44:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 66
maintainers: ["rbelem"]
openGraphImageUrl: "https://opengraph.githubassets.com/aaa8d9421fdd826ec1020335b2e484091c15d992937f01f3ed78a6b838d43789/rbelem/devbox-global"
---

# devbox-global

My personal development environment, kept as a package set rather than a pile
of dotfiles.

[Devbox](https://www.jetify.com/devbox/) resolves the environment from
`devbox.json`. Most packages come straight from the nixpkgs registry. The ones
that need patching, pinning or building differently live in `devbox.d/`, one
Nix derivation each, so every package is inspectable and reproducible instead
of implicit.

Run `bin/repo-stats` for the current counts. `bin/vet-flakes` checks every
derivation, and `bash tests/run-checks.sh` runs the whole gate.

## Why a derivation instead of a registry package

Most tools need nothing special. A few cases come up often enough to be worth a
file each.

**Upstream ships a prebuilt binary, not source.** `devbox.d/anydoc` wraps a CLI
whose core is a prebuilt napi-rs native module. The npm tarball and the
platform-specific `.node` addon are fetched separately, the addon is dropped
into the package directory where the napi loader looks for it, and
`autoPatchelf` fixes the glibc linkage. `devbox.d/docling` and
`devbox.d/playwright-cli` take the same shape.
