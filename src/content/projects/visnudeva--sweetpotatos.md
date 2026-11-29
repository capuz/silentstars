---
repo: "visnudeva/SweetPotatOs"
name: "SweetPotatOs"
description: "Arch-based Linux distro built to make potatoes sweet again."
readmeQualityOk: true
url: "https://github.com/visnudeva/SweetPotatOs"
homepage: "https://sourceforge.net/projects/sweetpotatos"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [50, 21]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-07-28T13:24:41Z"
lastCommitAt: "2026-11-29T12:27:36Z"
lastReleaseAt: "2026-09-27T09:28:39Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 54
maintainers: ["visnudeva"]
openGraphImageUrl: "https://opengraph.githubassets.com/64c5efc2dedc60fd543a6b820f772f53724b6e010323fc4ad17d7c4ee8658aac/visnudeva/SweetPotatOs"
fundingLinks: ["KO_FI:https://ko-fi.com/visnu_deva", "CUSTOM:https://www.redbubble.com/people/PodgaiaDesigns/shop?anchor=profile&collections=4598231"]
---

https://github.com/user-attachments/assets/e691dc3f-ec47-4dbb-8b17-b43982426968

# SweetPotatOs

## What you get

- Live Swirl session (`liveuser`, empty password, sudo without password)
- Autologin on tty1 → SweetPotato Swirl desktop (foot, Thunar, mako, NetworkManager, …)
- Installer autostarts on the live desktop; also **Mod+i**, desktop *Install SweetPotatOs*, or `sweetpotatos-calamares`
- Installed system uses the live squashfs, GRUB, and **Ly** on tty2

## Download

Get the ISO and `.sha256` from SourceForge Files (newest release folder):

**[Download SweetPotatOs](https://sourceforge.net/projects/sweetpotatos/files/)** · [Project page](https://sourceforge.net/projects/sweetpotatos/)

Verify after download:

```bash
sha256sum -c Sweetpotatos_*.iso.sha256
```

To publish a new build from this repo:

```bash
SF_USER=your_sourceforge_username SF_RELEASE=YYYY.MM.DD ./sourceforge/upload.sh
```

Then in SourceForge: Files → that release → ⓘ on the `.iso` → set as default download.
