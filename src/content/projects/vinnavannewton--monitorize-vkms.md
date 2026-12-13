---
repo: "vinnavannewton/monitorize-vkms"
name: "monitorize-vkms"
description: "Optional VKMS kernel module for Monitorize, carrying required upstream-in-development VKMS functionality until it reaches mainstream Linux kernels."
readmeQualityOk: true
url: "https://github.com/vinnavannewton/monitorize-vkms"
language: "Python"
languages: ["Python", "C"]
languagePcts: [65, 29]
topics: ["drm", "headless", "kernel-module", "linux", "linux-kernel", "virtual-display"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-12T16:04:29Z"
lastCommitAt: "2026-12-13T19:17:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 45
maintainers: ["vinnavannewton", "mripard"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac9024d0aa6170d9cc214ac0e67722f743e1ac8d094d55b0a83179ec50e2f1b6/vinnavannewton/monitorize-vkms"
---

# monitorize-vkms

Standalone virtual display tool and out-of-tree VKMS kernel module for Linux.

`monitorize-vkms` enables creating real DRM/KMS virtual monitors with custom resolutions and refresh rates, complete with dynamic EDID generation and desktop layout integration for validated backends.

It can be used as a **standalone CLI tool** or as the backend for [project-monitorize](https://github.com/vinnavannewton/project-monitorize).

Monitorize VKMS is derived from Linux VKMS at commit
`6648301c5bb2ef23f0fb15bcb01d21ff66f36799` (Linux 7.1-rc5),
with VKMS changes from Louis Chauvet’s v5 “Introduce multiple
configFS attributes” patch series and Monitorize-specific adaptations.

See src/vkms/ORIGIN.md for provenance.

---

## Supported desktops

| Desktop Environments          | Compatibility |
| ----------------------------- |:-------------:|
| KDE Plasma                    | ✅             |
| GNOME                         | ✅             |
| Cinnamon X11                  | ✅             |
| Hyprland (Aquamarine 0.15.1+) | ✅             |
| Niri                          | ✅             |
| COSMIC                        | ❌             |

---
