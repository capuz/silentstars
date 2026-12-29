---
repo: "batjeciftci/openxcloud"
name: "openxcloud"
description: "Native C++17 Xbox Cloud Gaming & Remote Play client for LG webOS 3.5+, Samsung Tizen 5.5+, and Android / Android TV. Zero telemetry, free & open source."
readmeQualityOk: true
url: "https://github.com/batjeciftci/openxcloud"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["cpp17", "homebrew", "lg-tv", "open-source", "remote-play", "samsung-tv", "sdl2", "smart-tv", "tizen", "webos"]
stars: 39
forks: 1
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-15T19:27:06Z"
lastCommitAt: "2026-12-29T14:33:51Z"
lastReleaseAt: "2026-12-15T21:30:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 39
maintainers: ["batjeciftci"]
openGraphImageUrl: "https://opengraph.githubassets.com/8662f39c5d5dafda3b97cb4352e256e944480b8eee0477ab1ae92f533b863869/batjeciftci/openxcloud"
---

Most TV streaming clients ship a browser engine to a television with a 1 GHz ARMv7 core and
call it an app. OpenXCloud skips the browser stack and runs one pure C++17 native engine as
close to bare metal as each TV OS allows. On **LG webOS**, it ships as an ARMv7 ELF binary
(**~4.7 MB** IPK, `< 5 MB`, zero Chromium) using SDL2, `libdatachannel` WebRTC, Opus audio, raw Linux
evdev controllers, and NDL/SS4S hardware H.264 decode. On **Samsung Tizen 5.5+**, the same
C++17 core, UI, and WebRTC stack compiles to a **~2.7 MB** signed WebAssembly `.wgt` using
Samsung's EMSS `kLowLatency` hardware decode and Tizen Sockets, with zero React or DOM web
UI. On **Android TV, Google TV, Fire TV, Nvidia Shield, Sony Bravia, and Android 5.0+**, the
same C++17 engine compiles natively (`armeabi-v7a`, `arm64-v8a`, `x86_64`) into a **~33 MB**
universal signed `.apk` with Android NDK `AMediaCodec` hardware H.264 decode, SDL2 GLES2 UI +
AAudio/OpenSL ES audio, and a bundled Mozilla CA store for 2015+ Android 5-7 TVs. All targets
support Xbox Cloud Gaming and Remote Play with 0% telemetry.
