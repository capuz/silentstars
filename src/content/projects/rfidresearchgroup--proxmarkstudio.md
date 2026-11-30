---
repo: "RfidResearchGroup/ProxmarkStudio"
name: "ProxmarkStudio"
description: "A cross-platform Proxmark GUI—built on Tauri 2.0—with support for Windows, Linux, macOS, Android, and iOS."
readmeQualityOk: true
url: "https://github.com/RfidResearchGroup/ProxmarkStudio"
language: "Vue"
languages: ["Vue", "TypeScript"]
languagePcts: [33, 24]
stars: 27
forks: 2
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-10-29T03:02:12Z"
lastCommitAt: "2026-11-30T12:37:10Z"
lastReleaseAt: "2026-11-30T08:10:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 46
maintainers: ["xianglin1998"]
openGraphImageUrl: "https://opengraph.githubassets.com/552e5bce858a006fe6f73d0caa0ec78ed919c4bc903239673aac7e7476afdb8e/RfidResearchGroup/ProxmarkStudio"
---

# Proxmark Studio

A cross-platform workbench for **Proxmark3 and Proxmark5** hardware, built with
[Tauri 2](https://v2.tauri.app/start/), Vue 3, Pinia and TypeScript.

Proxmark Studio wraps the embedded Proxmark client from
[`tauri-plugin-proxmark3`](https://github.com/xianglin1998/tauri-plugin-proxmark3)
in a focused desktop/mobile interface: connect over USB serial, Bluetooth LE,
Bluetooth SPP or a direct Wi-Fi/TCP endpoint, inspect the device, browse its
working directory and run client commands in an xterm.js terminal.

The UI is model-neutral. Device names, targets and transports are read from the
connected client at runtime, so the same build works with RDV4, GENERIC,
ULTIMATE, ICOPVX, Proxmark5 and other Proxmark variants.
