---
repo: "SorcRR/MacRazer"
name: "MacRazer"
description: "Native macOS menu bar app to control Razer mice (battery, DPI, RGB, button remap) over USB HID, no Synapse required. Tested on Cobra HyperSpeed and Atheris."
readmeQualityOk: true
url: "https://github.com/SorcRR/MacRazer"
homepage: "https://macrazer.com"
language: "Swift"
languages: ["Swift"]
languagePcts: [98]
topics: ["gaming-mouse", "hid", "macos", "menubar", "openrazer", "razer", "swift", "battery-monitor", "macos-app", "razer-synapse"]
stars: 58
forks: 18
openIssues: 2
closedIssues: 17
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-06-24T11:11:36Z"
lastCommitAt: "2026-12-24T10:46:55Z"
lastReleaseAt: "2026-09-11T17:52:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 41
maintainers: ["SorcRR", "k4ton"]
openGraphImageUrl: "https://opengraph.githubassets.com/faac51ca1593909c925737512401529bf72c7ced0094f911de6839785beeff74/SorcRR/MacRazer"
fundingLinks: ["KO_FI:https://ko-fi.com/sorcrr"]
---

# Razer mouse control for macOS

A native menu bar app to control Razer mice on macOS. Razer does ship a Synapse for Mac now,
but its [supported-device list](https://mysupport.razer.com/app/answers/detail/a_id/14809/~/razer-synapse-for-mac-supported-and-compatible-devices)
is short and doesn't include the Cobra HyperSpeed or Atheris — this fills that gap. It talks
to the mouse directly over USB HID (no kernel extension, no driver install), using a protocol
ported from [OpenRazer](https://github.com/openrazer/openrazer).

Website, with the download and setup help: [macrazer.com](https://macrazer.com/?utm_source=github&utm_campaign=readme)

Works best with the **Razer Cobra HyperSpeed** and the **Razer Atheris**, the two devices this
has actually been tested on. It detects any Razer mouse by name and should work with other
Razer mice that use the same HID protocol family, but those are untested, so treat support as
"likely to work, not verified" until someone confirms it on real hardware.

> Unofficial. Not affiliated with, authorized by, or endorsed by Razer Inc. See [NOTICE.md](https://github.com/SorcRR/MacRazer/blob/HEAD/NOTICE.md).
