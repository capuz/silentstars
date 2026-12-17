---
repo: "shadow-x78/orbiscreen"
name: "orbiscreen"
description: "High-performance, ultra-low latency virtual secondary display for Linux (Wayland & X11) streamed to Android tablets and phones."
readmeQualityOk: true
url: "https://github.com/shadow-x78/orbiscreen"
homepage: "https://orbiscreen.com"
language: "Rust"
languages: ["Rust", "Kotlin"]
languagePcts: [38, 22]
topics: ["android", "displaylink", "evdi", "gstreamer", "linux", "rust", "virtual-display", "wayland", "x11", "android-client"]
stars: 133
forks: 14
openIssues: 2
closedIssues: 38
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-07-17T10:31:48Z"
lastCommitAt: "2026-12-17T03:42:24Z"
lastReleaseAt: "2026-09-30T05:50:06Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 38
maintainers: ["shadow-x78"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1303870279/4d75fa98-6fd1-4db1-9915-e3e215d58a15"
discussionCount: 2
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
- [FAQ](#faq)
- [Documentation](#documentation)
- [License](#license)

---

## Overview

Orbiscreen turns a spare Android tablet or phone into a secondary display for a Linux desktop. The host creates a virtual monitor, either as a kernel display through DisplayLink's `evdi` (COSMIC, GNOME, X11) or as a compositor-native output on KDE Plasma and wlroots compositors, with no root and no share dialog. The display is encoded as H.264 and streamed to Android or to a web browser, with reverse control from touch, mouse, keyboard, and a pressure-sensitive stylus.

https://github.com/user-attachments/assets/cc0c2614-3328-4869-a2e1-7b332290ccb5
