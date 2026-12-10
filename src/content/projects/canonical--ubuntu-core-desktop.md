---
repo: "canonical/ubuntu-core-desktop"
name: "ubuntu-core-desktop"
description: "This directory contains an image of Ubuntu Core Desktop."
readmeQualityOk: true
url: "https://github.com/canonical/ubuntu-core-desktop"
language: "Shell"
languages: ["Shell"]
languagePcts: [96]
stars: 150
forks: 28
openIssues: 2
closedIssues: 24
watchers: 18
contributors: 20
recentReleases: 3
createdAt: "2020-08-21T06:14:27Z"
lastCommitAt: "2026-12-10T18:42:55Z"
lastReleaseAt: "2026-11-21T00:12:14Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 48
maintainers: ["chris-bainbridge", "gabelluardo", "jibel"]
openGraphImageUrl: "https://opengraph.githubassets.com/09efa83bb93d5fb1bf3cca091cc89fc98ea226ff6bd4134e879c63c93317582f/canonical/ubuntu-core-desktop"
---

# Ubuntu Core Desktop

Ubuntu Core Desktop explores a new foundation for Ubuntu desktops: a modular, confined system built on Ubuntu Core's transactional, snap-based architecture. The goal is to make desktop systems easier to assemble, manage, and update reliably across a range of devices and use cases.

The current developer preview provides an **Ubuntu Core 26 image with a GNOME desktop session**. The image is assembled from independently maintained snaps, with the desktop session delivered as a confined component rather than through a traditional mutable installation.

Potential uses include kiosks and information displays, managed workstations, and other purpose-built desktop environments. The project also provides a testbed for developing and evaluating desktop confinement, image composition, and update workflows.

> **Developer preview — not for production use.** This is an experimental image, not a supported general-purpose Ubuntu Desktop release. See [Current limitations](#current-limitations) before trying it.

## Get started

You can download a prebuilt GNOME image and run it in QEMU, or write the installer to a USB stick and install it on a physical disk.
