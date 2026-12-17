---
repo: "daedlock/hyperbox"
name: "hyperbox"
description: "Hyper fast email client for the modern human, written in Rust. Linux, macOS and Windows."
readmeQualityOk: true
url: "https://github.com/daedlock/hyperbox"
homepage: "https://hyperbox.email"
language: "Rust"
languages: ["Rust", "QML"]
languagePcts: [57, 35]
topics: ["calendar", "desktop-app", "email", "email-client", "gpl3", "imap", "linux", "local-first", "macos", "mail-client"]
stars: 179
forks: 5
openIssues: 3
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-29T16:27:56Z"
lastCommitAt: "2026-12-17T11:05:59Z"
lastReleaseAt: "2026-11-30T22:54:13Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 33
maintainers: ["daedlock"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5164964a88618a1dba27f2071e24ac4f27d19102bd37b5be77a264d93146cb0/daedlock/hyperbox"
fundingLinks: ["CUSTOM:https://paypal.me/hossamsaraya"]
---

## Install

```sh
curl -fsSL https://hyperbox.email/install.sh | sh
```

```sh
yay -S hyperbox-bin
```

pacman updates it.

1. Download the AppImage from the [releases page](https://github.com/daedlock/hyperbox/releases).
2. Make it executable and start it once:

   ```sh
   mkdir -p ~/Applications && mv ~/Downloads/Hyperbox-*-linux-x86_64.AppImage ~/Applications/Hyperbox.AppImage
   chmod +x ~/Applications/Hyperbox.AppImage && ~/Applications/Hyperbox.AppImage
   ```

3. Hyperbox is now in your launcher.

No start? Install `fuse3`. On a tiling window manager, start a [keyring](https://github.com/daedlock/hyperbox/blob/HEAD/docs/install.md#keyring-linux) first.

1. Download the DMG from the [releases page](https://github.com/daedlock/hyperbox/releases).
2. Drag Hyperbox to Applications.
3. At the first open, macOS cannot verify Hyperbox (it is signed, not notarized). Click **Done**, then **System Settings › Privacy & Security › Open Anyway**. This happens once.
