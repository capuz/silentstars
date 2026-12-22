---
repo: "frostyard/snosi"
name: "snosi"
description: "A bootable container image build system using mkosi for creating Debian-based bootable containers and system extensions (sysexts)."
readmeQualityOk: true
url: "https://github.com/frostyard/snosi"
language: "Shell"
languages: ["Shell"]
languagePcts: [78]
stars: 33
forks: 5
openIssues: 13
closedIssues: 282
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-01-08T19:23:58Z"
lastCommitAt: "2026-12-22T20:20:10Z"
lastReleaseAt: "2026-05-22T19:31:54Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 55
maintainers: ["frostyard-machines", "openbotgit[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/affa643a464df094ef9c2afb902764d6684c8bbba94c4b92038b81edd19c3d8a/frostyard/snosi"
---

# snosi

snosi builds Debian Trixie bootc OCI images and `/usr`-only system
extensions (sysexts) with [mkosi](https://github.com/systemd/mkosi), for
people who want a desktop or server that installs and updates as one image.

**Status:** pre-release. Snow, Floe and Sundog pass VM fresh installs; Snowfield is untested on Surface hardware.

**Documentation:** [frostyard.org/docs](https://frostyard.org/docs/)

## Images

| Image | Purpose | Base |
| --- | --- | --- |
| **Snow** (`snow`) | GNOME workstation | Debian Trixie, newer Debian kernel |
| **Snowfield** (`snowfield`) | GNOME workstation for Surface devices | Debian Trixie, linux-surface kernel |
| **Floe** (`floe`) | Headless Podman server | Debian Trixie, newer Debian kernel |
| **Sundog** (`sundog`) | KDE Plasma Wayland workstation | Debian Trixie, newer Debian kernel |

`shared/kernel/` selects each kernel and says which suite it comes from.
The sysexts add optional software to any image; the
[sysext design](https://github.com/frostyard/snosi/blob/HEAD/docs/design/sysexts.md) lists them.
