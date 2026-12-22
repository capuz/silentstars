---
repo: "erikdubois/nemesis_repo"
name: "nemesis_repo"
description: "Erik Dubois' pre-built Arch Linux package repository"
readmeQualityOk: true
url: "https://github.com/erikdubois/nemesis_repo"
homepage: "https://erikdubois.github.io/nemesis_repo/"
language: "Shell"
languages: ["Shell", "HTML", "CSS"]
languagePcts: [43, 33, 24]
stars: 23
forks: 13
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-04-25T10:03:23Z"
lastCommitAt: "2026-12-22T08:52:47Z"
status: "thriving"
tags: ["solo_builder", "funded", "fork_magnet"]
healthScore: 90
undervaluedScore: 70
maintainers: ["erikdubois"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a7cc6a211d3d88b86898265b78047336f4ce1059b38d4775bd32b67603ccaad/erikdubois/nemesis_repo"
fundingLinks: ["GITHUB:https://github.com/erikdubois", "PATREON:https://patreon.com/kiroproject", "KO_FI:https://ko-fi.com/erikdubois", "CUSTOM:https://www.paypal.me/erikdubois"]
---

# NEMESIS REPOSITORY

A pacman package repository for Kiro and Arch-based systems. It holds the
extra software you install **after** a clean install — the desktop apps,
themes, and tools (Spotify and friends) that aren't part of the base system.

Learn, have fun and enjoy.

> **Note** — this is *not* the install-time repo. The `kiro_repo` is used by the
> Calamares installer while building the system and disappears after reboot.
> The nemesis repo is the one you opt into and keep, to pull in extras whenever
> you like.

## Screenshots

## Add the repository

`nemesis_repo` is PGP-signed by the Kiro key (trusted via `kiro-keyring`) and
inherits your global `SigLevel = Required`. The easiest way to add it is the
helper script — it trusts the key, installs `kiro-keyring` + `kiro-mirrorlist`,
and adds the repo (backing up your current `/etc/pacman.conf` first):

```
curl -sL bit.ly/nemesis-repo | sudo bash
```

Once set up, your `/etc/pacman.conf` holds the repo via the mirrorlist shipped
by `kiro-mirrorlist`:

```
[nemesis_repo]
Include = /etc/pacman.d/kiro-mirrorlist
```

`npacman` and the Arch Linux Tweak Tool can add the repo for you too.
