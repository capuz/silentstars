---
repo: "xerpi/vita-baremetal-loader"
name: "vita-baremetal-loader"
description: "PSVita bare-metal payload loader"
readmeQualityOk: true
url: "https://github.com/xerpi/vita-baremetal-loader"
language: "C"
languages: ["C", "Assembly"]
languagePcts: [63, 26]
stars: 22
forks: 3
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2017-07-13T19:56:20Z"
lastCommitAt: "2026-12-22T10:36:35Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 35
maintainers: ["xerpi"]
openGraphImageUrl: "https://opengraph.githubassets.com/29708cf0b024196be2140ebcf7b11119940e2f73cf241af820a138aa53ad4182/xerpi/vita-baremetal-loader"
---

# PSVita bare-metal loader

## What's this?

This is a kernel plugin that lets you run bare-metal (i.e. without an OS beneath) payloads in ARMv7 non-secure System mode.

## How does it work?

At first, the plugin allocates a physically contiguous buffer where it loads the payload (`PAYLOAD_PATHS` in `config.h`).
Then it triggers a power standby request and when PSVita OS is about to send the [Syscon](https://wiki.henkaku.xyz/vita/Syscon)
command to actually perform the standby, it changes the request type into a soft-reset and the resume routine address to a custom one (`resume.S`).

Once the PSVita wakes from the soft-reset, the custom resume routine identity maps the scratchpad (address [0x1F000000](https://wiki.henkaku.xyz/vita/Physical_Memory)) using a 1MiB section.
Then the payload bootstrap code (`payload_bootstrap.S`) is copied to the scratchpad and a jump is done to that location afterwards (passing some parameters such the payload physical address).
