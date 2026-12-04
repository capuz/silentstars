---
repo: "HaziqDanish211/ZyqDriversMali"
name: "ZyqDriversMali"
description: "Experimental Vulkan driver (Mesa PanVK on kbase) for Mali-G57 Android emulators"
readmeQualityOk: true
url: "https://github.com/HaziqDanish211/ZyqDriversMali"
language: "C"
languages: ["C", "C++"]
languagePcts: [71, 21]
topics: ["android", "bifrost", "driver", "emulator", "gpu-driver", "mali", "mali-g57", "mesa", "mesa3d", "mesa3d-drivers"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-03T02:50:28Z"
lastCommitAt: "2026-12-04T04:38:45Z"
lastReleaseAt: "2026-12-03T18:37:29Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 37
maintainers: ["HaziqDanish211", "bkkae526", "hakhs211"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7c9c722c194390aa75022ea813962fb25cda110b90b33260ea671a297327609/HaziqDanish211/ZyqDriversMali"
---

---

> **Important**
>
> This is an experimental driver project, not a ready-to-install replacement
> for your device's graphics driver. The source has been migrated, but this
> repository's migrated build has **not yet been compiled or tested on a
> Mali-G57 device**.

## Project

**ZyqDriversMali** explores a Vulkan **PanVK** path for **Mali-G57 (Valhall v9)**
through Android's proprietary **kbase Job Manager (JM)** interface.

The project is focused on a reproducible source and build path. A successful
compile would still not prove that the driver loads, renders correctly, or is
stable on real hardware.

## Build

See [`driver/README.md`](https://github.com/HaziqDanish211/ZyqDriversMali/blob/HEAD/driver/README.md) for prerequisites and details.
With Android NDK r27d installed:

```sh
cd driver
./build.sh "$ANDROID_NDK_HOME"
```
