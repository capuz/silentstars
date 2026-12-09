---
repo: "BradleyFarquharson/cohere-metal"
name: "cohere-metal"
description: "Cohere Transcribe 2.0 Nano on hand-written Metal kernels: 397x real time on an M5 Pro, same accuracy as Cohere's own code"
readmeQualityOk: true
url: "https://github.com/BradleyFarquharson/cohere-metal"
language: "Swift"
languages: ["Swift", "Metal"]
languagePcts: [52, 30]
stars: 134
forks: 16
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-12-08T02:43:08Z"
lastCommitAt: "2026-12-09T17:11:59Z"
status: "newborn"
tags: []
healthScore: 82
undervaluedScore: 25
maintainers: ["BradleyFarquharson", "avion23", "RedCat888"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb2ce2cc3620fa39791576d35549b55f3ff9df539fc4e4637c1dd72f801ccb30/BradleyFarquharson/cohere-metal"
---

# cohere-metal

[Cohere Transcribe 2.0 Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) running on your Mac's GPU, on hand-written Metal kernels. There's no PyTorch, Core ML or MLX at runtime, unless you opt in to the [Neural Engine encoder](#the-neural-engine-encoder). It's Swift, about 1,000 lines of Metal, and one weights file.

On an M5 Pro it transcribes LibriSpeech test-clean at **397x real time** with a **1.77% word error rate**. That's the same accuracy as Cohere's own PyTorch code, and **5.9x faster**. A typical 6-second sentence comes back in about **15 ms**.

This is an unofficial port and isn't affiliated with Cohere. Cohere Labs made the model and released it under Apache 2.0.

## Results

LibriSpeech test-clean: 2,620 clips, 5.4 hours of read English speech. Measured on a MacBook Pro (M5 Pro, 24 GB, macOS 27.2) that was also running other apps. Each clip is timed from samples in memory to finished text, one clip at a time, with no batching.
