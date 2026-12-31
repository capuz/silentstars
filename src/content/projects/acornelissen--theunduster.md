---
repo: "acornelissen/TheUnduster"
name: "TheUnduster"
description: "Find and remove dust and scratches from scanned film. A local macOS app (Tauri 2 + Svelte 5 + Rust) with on-device neural defect detection and LaMa inpainting."
readmeQualityOk: true
url: "https://github.com/acornelissen/TheUnduster"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [46, 29]
topics: ["darkroom", "dust-removal", "film", "film-scanning", "image-restoration", "inpainting", "macos", "onnx", "photography", "rust"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-07-07T22:18:42Z"
lastCommitAt: "2026-12-31T11:26:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 49
maintainers: ["acornelissen"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4b6c5848bc155eab49a2c3c3ec0d09a5f47a275175e1b796e5c6ec73690b766/acornelissen/TheUnduster"
discussionCount: 0
---

# TheUnduster

TheUnduster is a macOS desktop app that finds and removes dust and scratches from scanned film. Open a scan or a whole roll, and for each frame:

1. The app marks the dust it finds.
2. You look the marks over, change what's wrong, and click "Clean this frame".
3. You compare the result with the scan and check the frame off.

Then you export the frames you checked. Nothing is cleaned until you ask for it, and your scans are never changed. Outside the repairs an export keeps every pixel as it was, unless you choose to save as JPEG, which compresses the picture again. The [user manual](https://github.com/acornelissen/TheUnduster/blob/HEAD/docs/user-manual.md) explains it all.

Under the hood it's a Tauri 2 + Svelte 5 frontend over a Rust engine. The dust detector is a neural network that runs through ONNX Runtime, using CoreML on Apple silicon with a CPU fallback. Small marks are filled from the film around them, larger ones by LaMa, an inpainting model. Both models are downloaded from inside the app, on a click. The app targets Apple silicon Macs first.
