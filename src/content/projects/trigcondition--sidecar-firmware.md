---
repo: "trigcondition/sidecar-firmware"
name: "sidecar-firmware"
description: "Sidecar | Expander firmware: the engine for Sidecar. Unofficial."
readmeQualityOk: true
url: "https://github.com/trigcondition/sidecar-firmware"
homepage: "https://trigcondition.github.io/sidecar-expander/"
language: "C++"
languages: ["C++"]
languagePcts: [66]
stars: 5
forks: 5
openIssues: 8
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-19T14:39:19Z"
lastCommitAt: "2026-12-24T10:45:41Z"
lastReleaseAt: "2026-11-17T19:28:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 76
undervaluedScore: 68
maintainers: ["trigcondition"]
openGraphImageUrl: "https://opengraph.githubassets.com/8efce1f2f3a8eca5eeee8d2f2f2f0e669c5d8b09cbdb6c8d6010349a8794d95e/trigcondition/sidecar-firmware"
---

# Sidecar | Expander: firmware

> **`dev` is the development branch: unstable, not a release.** It carries work after Sidecar 0.5.3 and can need matching
> builds of both repos; flash at your own risk; keep your 0.5.3 firmware for rollback. Use `main` for a release. Pull
> requests go to `dev` (see CONTRIBUTING.md).

The source of the Sidecar firmware: the engine that runs on a **Raspberry Pi 4B or Pi 5** on the USB port of an Analog
Rytm MKII, or of an Analog Four MKII, and adds voices, effects and a sequencer to it. One SD card boots both boards. The
Pi 4B is the main target, and the one the measurements are made on; the Pi 5 scales its HDMI picture.

> **Sidecar Mini (Teensy 4.1) is phased out.** It is frozen at 0.1.0: no new features. Its source stays in `teensy/`
> and in the history (commit `101a3fb`) for reference, and the 0.1.0 release stays downloadable.

This repository holds the source of **Sidecar 0.6.0**, a leaner Rytm. The release before it is 0.5.3. It updates the Pi from the web page
(Settings > Update, one `.scu` file) and has a Rytm part to flash too (OS 1.74 only; see below for what the Pi does without it).
**What 0.6.0 adds** since 0.5.3, in plain words:
