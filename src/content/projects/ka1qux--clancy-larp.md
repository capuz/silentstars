---
repo: "ka1qux/clancy-larp"
name: "clancy-larp"
description: "Clancy: a compatibility layer that runs an Xbox Series title on Windows (D3D12) from files the user supplies. GPL-3.0-or-later; origins in NOTICE."
readmeQualityOk: true
url: "https://github.com/ka1qux/clancy-larp"
language: "HLSL"
languages: ["HLSL", "Rust"]
languagePcts: [78, 21]
stars: 46
forks: 5
openIssues: 26
closedIssues: 37
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-06T15:03:06Z"
lastCommitAt: "2026-12-08T17:42:10Z"
lastReleaseAt: "2026-12-07T19:39:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 72
undervaluedScore: 39
maintainers: ["ka1qux"]
openGraphImageUrl: "https://opengraph.githubassets.com/da87f79711119bf9e2d2935f66d78736a897d17332a3c0f0c646ba4e570db124/ka1qux/clancy-larp"
---

# Clancy

**A compatibility layer that runs an Xbox Series title natively on Windows,
from files you supply.** The title's own x86-64 code runs directly on your CPU;
its system calls are answered by the layer, and its Direct3D 12.X command
streams and shaders are translated to ordinary Direct3D 12 on your graphics
card. Where the code came from is in [NOTICE](https://github.com/ka1qux/clancy-larp/blob/HEAD/NOTICE).

> 🇧🇷 **[Guia em português (instalar e jogar)](https://github.com/ka1qux/clancy-larp/blob/HEAD/README.pt-BR.md)**

> **This repository contains no game files, code or assets.** You need your
> own copy of the game. The project is not affiliated with or endorsed by the
> game's developer or publisher.

> **Important**
>
> **NVIDIA cards (GeForce GTX / RTX): one required step, once.** In the Clancy
> folder, right-click **`nvidia-shader-heap.cmd`** > **Run as administrator**.
> Without it the NVIDIA driver keeps only 512 MB for the game's shaders, and the
> game **closes after a while with "Device Lost" / `0x887A0005`**. It takes a
> second and changes only the setting for `clancy.exe`. Details in
> [Step 4](#step-4---nvidia-cards-only-raise-the-drivers-shader-heap).
