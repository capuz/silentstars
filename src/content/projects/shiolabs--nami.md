---
repo: "shiolabs/nami"
name: "nami"
description: "The easy declarative package manager for Linux and macOS: list the apps you want in one file, and nami installs them on any distro."
readmeQualityOk: true
url: "https://github.com/shiolabs/nami"
homepage: "https://namios.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["arch-linux", "cli", "declarative", "developer-tools", "devenv", "dotfiles", "fedora", "home-manager", "linux", "nix"]
stars: 238
forks: 3
openIssues: 13
closedIssues: 4
watchers: 1
contributors: 0
recentReleases: 4
createdAt: "2026-11-25T21:21:34Z"
lastCommitAt: "2026-12-26T23:45:35Z"
lastReleaseAt: "2026-12-26T22:18:01Z"
status: "newborn"
tags: ["solo_builder", "under_pressure"]
healthScore: 74
undervaluedScore: 27
maintainers: ["shiolabs[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1472352664/40be912e-cabf-4b02-9520-4c366b67059b"
discussionCount: 0
---

**nami is a declarative package manager for Linux and macOS.** Packages, dotfiles, environment and services are declared in `user.nami`, written in the [nami language](https://github.com/shiolabs/nami/blob/HEAD/docs/guide/language.md). `nami apply` resolves the file against the package sources, installs into an isolated store and switches to the new generation atomically. Any generation can be restored.

- **Platforms:** Ubuntu, Fedora, Debian, Mint, Arch and other distributions, alongside apt or dnf. macOS 14 and later.
- **Sources:** nixpkgs (150,000 packages, with version constraints), Flathub, the AUR, PyPI, npm, crates.io, Go, RubyGems, NuGet, Hackage, LuaRocks, GitHub releases and local files. On macOS, also Homebrew casks and formulae, and the App Store.
- **Reproducibility:** `nami.lock` pins every package to an exact build.
- **Verification:** downloads are checked against a signature or checksum.

## Install

```sh
curl -fsSL https://namios.dev/install | sh
```
