---
repo: "Zaatra/Rapidshot"
name: "Rapidshot"
description: "Windows capture-to-model runtime: DXGI capture, fused GPU preprocessing, FP16 tensors, and direct Torch/CuPy/DLPack interop"
readmeQualityOk: true
url: "https://github.com/Zaatra/Rapidshot"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["desktop-duplication-api", "python", "real-time", "screen-capture", "windows"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-04-02T03:41:51Z"
lastCommitAt: "2026-12-29T14:19:29Z"
lastReleaseAt: "2026-09-20T18:38:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 80
maintainers: ["Zaatra"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e9062340546a1bc2378ffae1ea4ca8fc4354e3d094c1b93382895ab5369343e/Zaatra/Rapidshot"
discussionCount: 1
---

# RapidShot

**The Windows desktop, in Python, fresher than DXcam and mss on every PC we
measured: a NumPy array when you want one, a model-ready GPU tensor when you
don't (letterboxed and normalized, with the model's boxes mapped back to the screen,
new in 2.11), and only the tiles that actually changed, verified byte for byte and
delivered as a stream, a callback or an `async for`. Python 3.9 to 3.15.**

```text
Windows desktop ─┬─ native GPU frame → fused preprocessing → Torch / CuPy / DLPack
                 └─ exact changed tiles → the 1.5 MiB that moved, not the 7.9 MiB frame
```

## Measured, not claimed

Same benchmark, same build, on three PCs and four graphics configurations. Each
library was timed by **pixel age**: how old the screen's pixels were, from
Windows' own `Present()` of the frame, by the time they were a
`(1, 3, 640, 640)` FP16 tensor ready for a model. Medians of five passes.
