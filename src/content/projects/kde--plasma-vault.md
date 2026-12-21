---
repo: "KDE/plasma-vault"
name: "plasma-vault"
description: "Plasma applet and services for creating encrypted vaults"
readmeQualityOk: true
url: "https://github.com/KDE/plasma-vault"
homepage: "https://invent.kde.org/plasma/plasma-vault"
language: "C++"
languages: ["C++"]
languagePcts: [94]
stars: 64
forks: 8
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 33
recentReleases: 0
createdAt: "2017-02-13T07:21:28Z"
lastCommitAt: "2026-12-21T10:35:54Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 76
undervaluedScore: 49
maintainers: ["Montel", "bhush9", "veggero"]
openGraphImageUrl: "https://opengraph.githubassets.com/382484973e9886af345b8bcac25f737204565d3a7a676d2144dbeb23bbd9897a/KDE/plasma-vault"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

## Plasma Vault

Plasma applet and services for creating encrypted vaults.

### Getting Started

 - open the Plasma Vault applet from the System Tray (it may be hidden in the "Show hidden icons" popup)
 - click "Create a New Vault"
 - follow the vault creation wizard

Plasma Vault ships with a Dolphin plugin which allows locking and unlocking vaults from within Dolphin: right-click the vault's mountpoint (in `~/Vaults` by default) in Dolphin, and select the corresponding context menu option.

### CLI Usage

Mounting / unlocking a vault:

```sh
qdbus org.kde.kded6 /modules/plasmavault org.kde.plasmavault.openVault "<absolute path of encrypted backing folder>"
```

Unmounting / re-locking a vault:

```sh
qdbus org.kde.kded6 /modules/plasmavault org.kde.plasmavault.closeVault "<absolute path of encrypted backing folder>"
```

Note: depending on your distro, `qdbus` may be named `qdbus6` or `qdbus-qt6`.

### Migrating old mountpoints

Plasma Vault will automatically "lock" mountpoints when their corresponding vault is unmounted, preventing files from being saved their accidentally.
