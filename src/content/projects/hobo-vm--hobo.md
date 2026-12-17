---
repo: "hobo-vm/hobo"
name: "hobo"
description: "A CLI for ephemeral macOS, Linux and Windows VMs on Apple Silicon Macs, built on Apple's Virtualization framework"
readmeQualityOk: true
url: "https://github.com/hobo-vm/hobo"
homepage: "https://hobo.gsquared.app"
language: "Swift"
languages: ["Swift"]
languagePcts: [81]
stars: 33
forks: 2
openIssues: 50
closedIssues: 36
watchers: 2
contributors: 3
recentReleases: 8
createdAt: "2026-10-28T19:13:44Z"
lastCommitAt: "2026-12-17T22:56:19Z"
lastReleaseAt: "2026-12-06T17:48:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 42
maintainers: ["ggal625"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1437525423/e84cb824-df95-4ef7-ba2f-2190ee286e5b"
---

A command-line tool for ephemeral macOS, Linux and Windows VMs on Apple Silicon Macs,
built on Apple's Virtualization framework.
The full guide is at [hobo.gsquared.app](https://hobo.gsquared.app/).

```sh
hobo init                          # write a starter Hobo.toml
hobo validate                      # check it without building
hobo create dev                    # build a VM from ./Hobo.toml
hobo list
hobo start dev                     # headless under launchd; never steals focus
hobo ssh dev
hobo stop dev                      # clean shutdown; --force powers off
```

## Requirements

- Apple Silicon Mac, macOS 27+
- For Linux guests, `brew install qemu`: its `qemu-img` converts Ubuntu's cloud images
- To run Windows guests, a Windows on Arm ISO from [Microsoft](https://www.microsoft.com/en-us/software-download/windows11arm64). Read the caveats in [Guest operating systems](https://hobo.gsquared.app/guests/#windows) first

## Install

```sh
brew install hobo-vm/tap/hobo
```

Homebrew installs the [latest release](https://github.com/hobo-vm/hobo/releases/latest) and signs
it on your Mac. To build it yourself, see [Build from source](#build-from-source).
