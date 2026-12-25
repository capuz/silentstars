---
repo: "rodgod-rr/XeGfx-intel-drivers"
name: "XeGfx-intel-drivers"
description: "Linux i915 driver and Mesa Metal/Vulkan stack for unsupported Intel iGPUs on macOS (Hackintosh). Research code, testers wanted."
readmeQualityOk: true
url: "https://github.com/rodgod-rr/XeGfx-intel-drivers"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [61, 22]
topics: ["hackintosh", "i915", "intel-gpu", "kext", "macos", "mesa", "metal", "opencore", "raptor-lake", "vulkan"]
stars: 25
forks: 1
openIssues: 7
closedIssues: 8
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-12-16T14:04:53Z"
lastCommitAt: "2026-12-25T03:52:03Z"
lastReleaseAt: "2026-12-23T15:42:11Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 71
undervaluedScore: 43
maintainers: ["rodgod-rr"]
openGraphImageUrl: "https://opengraph.githubassets.com/da333b2b1df2d8d24c430700882df1979268b96ab6463824ac4e7606de5dae32/rodgod-rr/XeGfx-intel-drivers"
---

# XeGfx Intel Graphics Driver for macOS

A Metal driver for Intel integrated GPUs that macOS does not support (Tiger Lake and newer), for OpenCore PCs and
laptops. Linux's i915 driver runs inside the macOS kernel, and Metal goes through Mesa's Vulkan driver for Intel (ANV).
It replaces WhateverXe and Apple's `AppleIntelTGLGraphics`. Kernel extensions, Metal plugin, shader translator and the video
decoders and encoders are all in this repository.

It is developed on a Dell G15 5530 (Raptor Lake-HX, `8086:a78b`) and also works on an Alder Lake laptop (`8086:46a8`).
Other GPUs may have problems nobody has found yet: see [which GPUs](#which-gpus). The driver itself is generic. Everything specific to that laptop is
in [`g15/`](https://github.com/rodgod-rr/XeGfx-intel-drivers/blob/HEAD/g15/). It continues [gupaixao/xegfx-g15-5530](https://github.com/gupaixao/xegfx-g15-5530), which is built on
[watchthelight-labs/WTLIntelGfx](https://github.com/watchthelight-labs/WTLIntelGfx).

> **Research code.** It can panic or leave the screen black. Try it from a separate boot entry and keep a way back.
