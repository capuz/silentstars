---
repo: "AirKyzzZ/VIctory-Turing"
name: "VIctory-Turing"
description: "VIctory build tuned for RTX 20-series, 6 GB VRAM and 16 GB RAM PCs (GPL-3.0, based on VIctory-NVIDIA + low-end fork fixes). Results and setup: TURING.md. Bring your own copy of the title."
readmeQualityOk: true
url: "https://github.com/AirKyzzZ/VIctory-Turing"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 32
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-11-30T18:29:54Z"
lastCommitAt: "2026-12-01T09:06:39Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["trustno1-coder", "AirKyzzZ", "dyshay"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d2665a5b698cb71560205fa1e7e569d3b5034daa764b83e2fec9649ba48a2dc/AirKyzzZ/VIctory-Turing"
---

# VIctory-Turing

**Console-native PC runtime, tuned for the PCs most people actually own.**
RTX 20 series · 6 GB of VRAM · 16 GB of RAM

[Quick start](#quick-start) · [Where it stands](#where-it-stands) · [What's tuned](#whats-tuned) · [Roadmap](#roadmap-to-30-fps) · [Contribute](#contribute)

---

VIctory runs an Xbox Series title's own x86-64 executable natively on Windows: no CPU emulation. Its console APIs
are reimplemented, its D3D12.X calls become PC D3D12 and its RDNA2 shaders are translated to DXIL when the title
creates them.

Upstream [VIctory-NVIDIA](https://github.com/trustno1-coder/VIctory-NVIDIA) is tuned on big cards. **VIctory-Turing
is the same GPL-3.0 code, kept in sync with upstream, plus every fix that makes it run on a 6 GB / 16 GB PC**. They
are ported from other low-end forks or measured on one real RTX 2060 rig. You bring your own copy of the title;
nothing from the game is in this repository.

## Where it stands

Measured on an RTX 2060 6 GB, Ryzen 5 2600X, 16 GB of RAM and Windows 10, with the Series S profile and DLSS
performance.
