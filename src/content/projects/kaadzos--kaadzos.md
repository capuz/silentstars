---
repo: "KaadzOS/KaadzOS"
name: "KaadzOS"
description: "Minimal Debian 13 (trixie) live and installable distribution with a Sway/Wayland desktop, AMOLED theme and declarative pack manager — built and boot-tested in CI."
readmeQualityOk: true
url: "https://github.com/KaadzOS/KaadzOS"
homepage: "https://kaadzos.pages.dev"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [47, 27]
topics: ["debian", "debian-linux", "linux", "sway", "trixie", "wayland", "amoled", "live-build", "operating-system", "debian-derivative"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-01T13:09:38Z"
lastCommitAt: "2026-12-26T12:02:50Z"
lastReleaseAt: "2026-12-26T11:59:50Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["kaadipranav", "rambrodev"]
openGraphImageUrl: "https://opengraph.githubassets.com/18903d2b064ef4ebd92dafb8d5b3fb94b00a27bbc9c2418d2e1062859d3abd88/KaadzOS/KaadzOS"
---

1.4 GB ISO. Black theme. Built, booted and installed in CI before release.

---

---

## What it is

KaadzOS is a small Debian derivative: kernel, firmware, NetworkManager, Bluetooth, Sway, Waybar, foot, fuzzel, mako, and enough tooling to be a working desktop — a 1.47 GB hybrid ISO that boots on BIOS and UEFI and uses about 320 MiB of RAM at idle in QEMU. The 1.47 GB is small for a full desktop, but it is not small next to a Debian netinst or a bare Sway install: most of the size is the kernel, firmware, the Calamares installer and its runtime. Everything heavier (AI tooling, Android apps, Windows apps, dev toolchains) is installable afterwards from declarative "packs" instead of being baked into the image.

It is an operating system I actually boot, not a config-file collection: the repository contains the live-build configuration, the theme generator, the pack manager, a Calamares installer, and the CI harness that proves the image reaches a running compositor and installs to disk.

## The constraints shaped the design

Most of the interesting decisions here are forced by the environment, and that is the point:
