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
stars: 86
forks: 2
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 0
recentReleases: 0
createdAt: "2026-11-25T21:21:34Z"
lastCommitAt: "2026-12-16T14:43:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["shiolabs[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1472352664/40be912e-cabf-4b02-9520-4c366b67059b"
---

**nami is a declarative package manager for Linux and macOS.** You list the apps you want in one plain file, your user.nami.yaml, and nami makes your computer match it. It's YAML, so there's no new language to learn. It works on the distribution you already have (Ubuntu, Fedora, Debian, Mint, Arch and the others), next to apt or dnf, and on a Mac, and you can undo every change.

**Every source in one file:** nixpkgs' 140,000 packages in the version you ask for, Flathub apps, AUR packages, tools from PyPI, npm and six other registries, GitHub releases and your own downloads. On a Mac, Homebrew's casks and formulae and App Store apps too. Each install is ready-built and checked against its signature or checksum.

## Install

```sh
curl -fsSL https://namios.dev/install | sh
```

For Linux on x86_64 or ARM, and for Macs with Apple silicon or Intel and macOS 14 (Sonoma) or newer. It takes a minute or two, checks the download against its signed checksums, and you can [read the script first](https://github.com/shiolabs/nami/blob/HEAD/docs/guide/install.md#read-the-script-first). nami is in alpha: if something isn't working, `nami report` tells us.
