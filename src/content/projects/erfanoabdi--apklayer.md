---
repo: "erfanoabdi/apklayer"
name: "apklayer"
description: "Run Android APKs natively on Linux: real Android userspace, no emulator, no VM."
readmeQualityOk: true
url: "https://github.com/erfanoabdi/apklayer"
homepage: "https://erfanoabdi.github.io/apklayer/"
language: "C++"
languages: ["C++", "Java"]
languagePcts: [45, 23]
stars: 129
forks: 12
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-10-25T19:22:38Z"
lastCommitAt: "2026-12-22T10:39:44Z"
lastReleaseAt: "2026-11-08T12:17:14Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 92
undervaluedScore: 35
maintainers: ["erfanoabdi", "agustux"]
openGraphImageUrl: "https://opengraph.githubassets.com/3dc58a5bf946b59c1ffca960170c83e6c0df56a485f0e232cdb8db33bafcdcd4/erfanoabdi/apklayer"
---

# apklayer

Run Android APKs natively on Linux: Android's own native libraries, no emulator, no VM.

apklayer runs apps on **Android's own native libraries** (a LineageOS 24 `gsi_arm64` build: SurfaceFlinger, HWUI, libandroid_runtime, media, binder), loaded on the host by
bionic_translation, with apklayer's own hardware layer underneath (graphics, audio, media, GPU) on the host's standard interfaces (GBM/EGL/Wayland, PipeWire, GStreamer).
The framework runs on the JVM as unmodified AOSP (`android-all`) with Robolectric shadows.

```
app.apk ──dex2jvm──> JVM classes ─> android-all + Robolectric shadows, Android's native libraries   (runtime/host, bridge/native)
        │ binder (apklayer's userspace binder; the kernel's binderfs as an option)
        ▼
Android services as host processes: servicemanager, SurfaceFlinger, gralloc, HWC, audio, media     (aosp/, bridge/hals)
        │ dmabuf, real vsync
        ▼
apklayer-shell ──> one Wayland window per app                                                       (bridge/shell)
```
