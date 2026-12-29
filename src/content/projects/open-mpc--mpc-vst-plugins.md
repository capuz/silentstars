---
repo: "open-mpc/mpc-vst-plugins"
name: "mpc-vst-plugins"
description: "Native VST2 plugins with MPC screen skins for Akai MPC OS standalone."
readmeQualityOk: true
url: "https://github.com/open-mpc/mpc-vst-plugins"
homepage: "https://open-mpc.github.io/mpc-vst-plugins/"
language: "Python"
languages: ["Python"]
languagePcts: [43]
stars: 249
forks: 183
openIssues: 23
closedIssues: 416
watchers: 13
contributors: 151
recentReleases: 10
createdAt: "2026-09-23T12:38:55Z"
lastCommitAt: "2026-12-29T11:57:33Z"
lastReleaseAt: "2026-10-30T01:21:15Z"
status: "thriving"
tags: ["funded", "release_machine", "community_hub", "fork_magnet"]
healthScore: 98
undervaluedScore: 38
maintainers: ["sd88me", "claude", "tonyalonsotech"]
openGraphImageUrl: "https://opengraph.githubassets.com/23cba04d92077d3ffd40b54c2b3f66666eee7998f06f11a16ab2eefeb8059023/open-mpc/mpc-vst-plugins"
fundingLinks: ["KO_FI:https://ko-fi.com/sd88me"]
discussionCount: 23
---

# Open MPC: a plugin toolchain for MPC OS

Build, skin, release and distribute native plugins for **Akai MPC OS standalone devices** (MPC Live/One/X/Key, Force).
Plugins run inside MPC's built-in JUCE plugin host, so they behave like MPC's own instruments and effects: you add them to a
track, play them from pads, keys or the sequencer, turn them with Q-Links, and they save with the project. Each one gets its
own **native MPC touchscreen page**. No bridge, no background app, no `LD_PRELOAD` for plugins.

**Open MPC and Akai's SDK.** Akai's [MPC Plugin SDK](https://github.com/inmusic-software/mpc-plugin-builder-sdk) is for *building* a
plugin. Open MPC is the layer around it that users touch: the [catalog](https://open-mpc.github.io/) (checks, CPU ratings, reports),
the [Plugin Manager](https://github.com/open-mpc/plugin-manager), the installer app and sticks, MPC OS 3.9.1 support, browser tiles
and skin themes. New plugins are built with the SDK (vendored here at `vendor/mpc-plugin-builder-sdk`); Open MPC releases, lists,
installs and updates them, along with the plugins built on this repo's own wrapper.
