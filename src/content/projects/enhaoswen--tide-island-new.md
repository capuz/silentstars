---
repo: "enhaoswen/Tide-Island-New"
name: "Tide-Island-New"
description: "A smooth, lightweight, and flexible interactive Dynamic Island for Wayland."
readmeQualityOk: true
url: "https://github.com/enhaoswen/Tide-Island-New"
language: "C++"
languages: ["C++"]
languagePcts: [75]
topics: ["archlinux", "hyprland", "niri", "rice", "wayland", "linux"]
stars: 97
forks: 4
openIssues: 0
closedIssues: 21
watchers: 2
contributors: 2
recentReleases: 3
createdAt: "2026-09-07T06:06:53Z"
lastCommitAt: "2026-12-26T12:00:29Z"
lastReleaseAt: "2026-12-25T05:49:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 37
maintainers: ["enhaoswen", "ElhamSadiqi"]
openGraphImageUrl: "https://opengraph.githubassets.com/496b9989db78338e976bb3a71e3d0ce39a7ed28ff569158693cee5f169a9c202/enhaoswen/Tide-Island-New"
fundingLinks: ["GITHUB:https://github.com/enhaoswen"]
discussionCount: 0
---

Tide Island

## What is Tide Island?

Tide Island is a Dynamic Island for Linux desktops running Wayland: a small, living bar that shows what's
playing and expands into richer controls when you hover or click.

This repository is the **rewrite** of the original [Tide Island](https://github.com/enhaoswen/Tide-island). The
first version was built on Quickshell; this one talks to the GPU directly, so it stays light even if you leave it
running all day.

> **Warning**
>
> Tide Island is still early in development. Things may break, change, or move around between commits.
> If something goes wrong, please open an issue. It really helps.

## Why a rewrite?

We wanted three things: **better performance, less memory, and more room to grow.**

The original version depended on Quickshell, which brings the QML component system, a JavaScript runtime, and the
full Qt stack along with it. That's a lot of machinery for one small island at the top of the screen.

The rewrite drops all of that. It renders directly through **Vulkan or OpenGL ES** (via
[sokol](https://github.com/floooh/sokol)), so it starts fast, stays small, and leaves your system's resources to the
things you actually care about.
