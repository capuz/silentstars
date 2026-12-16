---
repo: "mgradwohl/tasksmack"
name: "tasksmack"
description: "TaskSmack: cross platform metrics viewer and task manager"
readmeQualityOk: true
url: "https://github.com/mgradwohl/tasksmack"
homepage: "https://mgradwohl.github.io/tasksmack/"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["clang", "cpp", "cpp23", "cross-platform", "imgui", "linux", "opengl", "process-monitor", "system-monitor", "windows"]
stars: 5
forks: 4
openIssues: 32
closedIssues: 2380
watchers: 0
contributors: 6
recentReleases: 5
createdAt: "2025-12-15T03:52:07Z"
lastCommitAt: "2026-12-16T01:11:53Z"
lastReleaseAt: "2026-11-26T03:13:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 100
maintainers: ["mgradwohl", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1116557716/51132a91-d6b1-46ee-af1a-260738fd9660"
discussionCount: 2
---

# TaskSmack

TaskSmack is a C++23 system monitor and task manager for Linux and Windows, built with Dear ImGui, ImPlot, SDL3, and OpenGL.

*The machine tab's Overview on Windows, in the Windows Dark theme.*

*The same Overview on Linux, live: every chart advances one sample at the update interval.*

## Highlights

- Sortable, filterable process table with tree view, multi-select, configurable columns, and process details (environment, connections, modules, open files, security context)
- CPU, memory, swap, storage, network, GPU, NPU, and battery histories
- Per-process CPU, memory, disk I/O, network, GPU, and NPU metrics when the platform exposes them
- Process termination, forced termination, priority and CPU affinity changes, suspend/resume, dump files, batch actions on several processes, I/O priority changes (ionice on Linux, the I/O priority hint on Windows), and Linux strace actions
- Services and Startup tabs that list and control services and startup apps (Windows Run keys, Startup folders and packaged apps; Linux XDG autostart, systemd units and cron jobs), and a System tab of hardware, firmware, network, driver, and crash facts
- TOML configuration, 22 bundled themes,…
