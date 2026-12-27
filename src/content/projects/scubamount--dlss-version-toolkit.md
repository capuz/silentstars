---
repo: "scubamount/dlss-version-toolkit"
name: "dlss-version-toolkit"
description: "DLSS Version Toolkit - Check and upgrade NVIDIA DLSS override versions on Windows"
readmeQualityOk: true
url: "https://github.com/scubamount/dlss-version-toolkit"
homepage: "https://scubalabs.pages.dev/#dlss-version-toolkit"
language: "C#"
languages: ["C#"]
languagePcts: [86]
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-21T07:35:36Z"
lastCommitAt: "2026-12-27T07:42:52Z"
lastReleaseAt: "2026-06-18T20:02:44Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 31
maintainers: ["scubamount", "github-actions[bot]", "YashaTheBoi"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1216745796/b9b0c346-f274-46a5-b2fd-09f0f7630ab9"
---

# DLSS Version Toolkit

Check the installed NVIDIA DLSS versions on Windows before you update a DLL or change a render preset. [Read the version grid](#how-versions-are-reported) to see which files are present.

**After Update All, check the run report.** The toolkit skips missing or invalid profiles, and the driver can reject a preset. The report shows which steps ran and which were skipped.

---

## TL;DR

**DLSS Version Toolkit** updates NVIDIA DLSS DLLs on Windows and lets you
apply render presets to driver profiles.

> **Pick your presets → click Update All → restart your game.** The toolkit scans every place DLSS
> lives on your system (NGX Release, the driver's OTA/staged versions, Streamline, and AnWave),
> finds the newest build of each DLL (Super Resolution, Frame Generation, Ray Reconstruction,
> DeepDVC, DLSSNR), downloads the latest official Streamline and DLSS SDKs, syncs those DLLs into NGX
> Release (and mirrors them to AnWave), whitelists the NVIDIA App so it stops reverting your
> choice, unlocks games it marks "not supported", and tries to write your presets to the selected driver profiles.
> It also updates itself.

It is one `.exe` file and has no installer.
