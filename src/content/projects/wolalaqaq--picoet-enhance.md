---
repo: "WolalaQAQ/PicoET-Enhance"
name: "PicoET-Enhance"
description: "Runtime per-eye gaze enhancement for PICO 4 Pro (Magisk module)"
readmeQualityOk: true
url: "https://github.com/WolalaQAQ/PicoET-Enhance"
language: "Rust"
languages: ["Rust"]
languagePcts: [44]
stars: 18
forks: 4
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-02T03:13:38Z"
lastCommitAt: "2026-12-14T19:52:00Z"
lastReleaseAt: "2026-11-14T16:25:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 54
maintainers: ["WolalaQAQ", "YukinoStuki2"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd8c385e210ef089ec155bde14afa6d23b041965db4b1ab4310208e52ae6f49d/WolalaQAQ/PicoET-Enhance"
---

# PicoET-Enhance

**Unlock real pupil diameter, independent per-eye expressions, 90/90 Hz tracking, on-headset tuning, and LAN camera streaming on the PICO 4 Pro.**

**English** | [简体中文](https://github.com/WolalaQAQ/PicoET-Enhance/blob/HEAD/README_zh.md)

[Features](#what-it-improves) · [Quick Install](#quick-install) · [Companion App](#using-the-companion-app) · [PC Studio](#pc-studio) · [Whole-Mouth Guide (Experimental)](https://github.com/WolalaQAQ/PicoET-Enhance/blob/HEAD/TONGUE.md) · [FAQ](#troubleshooting--faq) · [Developer Guide](#cli--advanced-controls) · [Community](#feedback--community)

---

**PicoET-Enhance** is a runtime Magisk module for the **PICO 4 Pro** (`PICO OS 5.13.7`, Magisk, SELinux Enforcing). It hooks `pxreyetrackingservice` in memory without modifying system files or shipping any PICO binaries, and ships a zero-permission companion app for post-processing tuning and LAN camera streaming.

## What It Improves

PICO 4 Pro tracks both eyes at 90 Hz, yet stock firmware hides real pupil diameter, mixes both eyes together before outputting facial expressions, and caps expression updates at about 24 Hz. PicoET-Enhance fixes all three at runtime:
