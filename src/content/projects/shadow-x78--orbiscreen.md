---
repo: "shadow-x78/orbiscreen"
name: "orbiscreen"
description: "High-performance, ultra-low latency virtual secondary display for Linux (Wayland & X11) streamed to Android tablets and phones."
readmeQualityOk: true
url: "https://github.com/shadow-x78/orbiscreen"
homepage: "https://orbiscreen.com"
language: "Rust"
languages: ["Rust", "Kotlin"]
languagePcts: [40, 23]
topics: ["android", "displaylink", "evdi", "gstreamer", "linux", "rust", "virtual-display", "wayland", "x11", "android-client"]
stars: 104
forks: 12
openIssues: 4
closedIssues: 27
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-07-17T10:31:48Z"
lastCommitAt: "2026-11-29T12:23:51Z"
lastReleaseAt: "2026-09-30T05:50:06Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 39
maintainers: ["shadow-x78", "elizmaFR"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1303870279/f7c871f4-9079-4c0e-8999-ac4062ae8c63"
discussionCount: 1
---

# Orbiscreen

Secondary monitor for Linux, powered by an Android tablet or phone.

---

## Language

**Website:** [orbiscreen.com](https://orbiscreen.com) · **Documentation:** [orbiscreen.com/docs](https://orbiscreen.com/docs)

---

## Table of Contents

- [Overview](#overview)
- [Comparison](#comparison)
- [Use cases](#use-cases)
- [Features](#features)
- [Desktop support](#desktop-support)
- [Installation](#installation)
- [Usage](#usage)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [FAQ](#faq)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Orbiscreen turns a spare Android tablet or phone into a secondary display for a Linux desktop. The host creates a virtual monitor, either as a kernel display through DisplayLink's `evdi` (COSMIC, GNOME, X11) or as a compositor-native output on KDE Plasma and wlroots compositors, with no root and no share dialog. The display is encoded as H.264 and streamed to Android or to a web browser, with reverse control from touch, mouse, keyboard, and a pressure-sensitive stylus.
