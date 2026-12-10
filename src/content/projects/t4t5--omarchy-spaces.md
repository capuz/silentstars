---
repo: "t4t5/omarchy-spaces"
name: "omarchy-spaces"
description: "Give every project its own space in Omarchy"
readmeQualityOk: true
url: "https://github.com/t4t5/omarchy-spaces"
homepage: "https://plugins.omarchy.org/plugin.html?id=com.t4t5.spaces"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["agent-orchestration", "multiplexer", "omarchy", "omarchy-plugin"]
stars: 65
forks: 9
openIssues: 4
closedIssues: 5
watchers: 2
contributors: 7
recentReleases: 6
createdAt: "2026-11-24T13:17:01Z"
lastCommitAt: "2026-12-10T15:55:11Z"
lastReleaseAt: "2026-12-01T22:53:37Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 39
maintainers: ["t4t5", "McoreD", "gyan-intectum"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fb60df522fc7e1351bfa4dae071b71b45c9fdc90176ecdab8a5d2291e5e5cc0/t4t5/omarchy-spaces"
---

# Omarchy Spaces

https://github.com/user-attachments/assets/6ef726cf-e43f-447a-a307-3944adb40aa4

Inspired by multiplexer apps like Rex and Herdr, but for your whole desktop:

- Every project gets its own **space**
- Every space has its own **tabs** (Hyprland workspaces)
- Keeps track of **agent status** across projects
- Spaces are **restored** after a reboot

Read about the thinking behind this in *[Apps are the wrong abstraction](https://t4t5.com/apps-are-the-wrong-abstraction/)*.

## Install

You need Omarchy 4.5 or newer.

**1. Install the plugin.** Choose "Left" (the default) when it asks where to put it. This replaces the built-in `omarchy.menu` and `omarchy.workspaces` components with `com.t4t5.spaces`.

```sh
omarchy plugin add https://github.com/t4t5/omarchy-spaces.git --enable
```

When it first starts, the plugin also downloads the `space` command into `~/.local/bin`.

**2. Add the mimimal key bindings** to `~/.config/hypr/bindings.lua`:
