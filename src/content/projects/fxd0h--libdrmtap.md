---
repo: "fxd0h/libdrmtap"
name: "libdrmtap"
description: "DRM/KMS screen capture library for Linux — embeddable, multi-GPU, privilege-managed"
readmeQualityOk: true
url: "https://github.com/fxd0h/libdrmtap"
language: "C"
languages: ["C"]
languagePcts: [93]
stars: 74
forks: 6
openIssues: 1
closedIssues: 31
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-14T06:51:57Z"
lastCommitAt: "2026-12-18T15:06:28Z"
lastReleaseAt: "2026-08-08T14:42:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 41
maintainers: ["fxd0h", "vlw", "jensvonbulow"]
openGraphImageUrl: "https://opengraph.githubassets.com/33dff7bd543ff2c01888b22a607b3f28a8b4bac81f054727cf7bf3a8dc5f44ad/fxd0h/libdrmtap"
discussionCount: 1
---

# 🔍 libdrmtap

**A zero-dependency C library for DRM/KMS framebuffer capture on Linux**

*Capture any Linux display — no Wayland, no PipeWire, no user prompts.*

---

## The Problem

Screen capture on modern Linux is a mess:

- **Wayland prevents** unprivileged screen capture by design
- **PipeWire/xdg-desktop-portal** require user interaction every time
- **Login screens** (GDM, SDDM) can't be captured at all — no compositor running
- **RustDesk, Sunshine, and others** have fought this for 4+ years with no clean solution
- **No embeddable C library** exists for direct framebuffer capture

## The Solution

**libdrmtap** goes below the compositor — directly to the kernel's DRM/KMS subsystem — to capture the framebuffer without any user interaction, compositor cooperation, or display server dependency.
