---
repo: "sonerx7/Nexvyn-OS-NX"
name: "Nexvyn-OS-NX"
description: "Nexvyn OS - a desktop OS shell for Nintendo Switch homebrew (.nro): the App Market (Store/: apps, games, themes, fonts) and the SDK for app developers (SDK/: Lua, JavaScript, Python, Squirrel, C, Java; English and Turkish)."
readmeQualityOk: true
url: "https://github.com/sonerx7/Nexvyn-OS-NX"
language: "Lua"
languages: ["Lua"]
languagePcts: [50]
topics: ["app-market", "atmosphere", "cpython", "desktop-environment", "homebrew", "libnx", "lua", "nexvyn-os", "nintendo-switch", "nro"]
stars: 90
forks: 5
openIssues: 1
closedIssues: 8
watchers: 3
contributors: 3
recentReleases: 10
createdAt: "2026-10-30T01:49:06Z"
lastCommitAt: "2026-12-06T12:26:23Z"
lastReleaseAt: "2026-11-09T02:49:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 37
maintainers: ["sonerx7", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/173e2ee118978540b78ea34d96900e9803e69fa115225cb1b050d10f39886c35/sonerx7/Nexvyn-OS-NX"
discussionCount: 1
---

Official Discord Community: https://discord.gg/gHfSaBJfFt</h1>

- One `.nro`, opened from the Homebrew Menu. No reboot, no partitioning.
- A windowed desktop (Dock or taskbar layout), 70+ built-in apps and an App Market where every item is reviewed.
- **Nexvyn OS SDK (SDK 1.16 & Native SDK 1.5):** 4 official primary language tracks (**Lua 5.4.7** with Generational GC, **JavaScript ES2023** on QuickJS-ng 0.17.0, **Python 3.12** on CPython 3.12.16, and **Native C/C++** with Frozen ABI v1), the **NXUI Retained & Semantic UI Engine (`nxui.*` & `nxn_nxui_*`)**, the **NexGFX PBR 3D renderer**, and an AI-ready SDK (`SDK/AI/llms.txt`).

### What's new in 1.4.73

- Fixes the shared JIT code arena: a buffer carved from the arena now takes its `rw`/`rx` views, cache maintenance and fault membership from the arena that owns the code-memory object instead of its own empty handle.
