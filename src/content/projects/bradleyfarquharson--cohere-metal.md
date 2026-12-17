---
repo: "BradleyFarquharson/cohere-metal"
name: "cohere-metal"
description: "Cohere Transcribe 2.0 Nano on hand-written Metal kernels: about 400x real time on an M5 Pro, the same accuracy as Cohere's own code, word timestamps, and an optional 200 MB model."
readmeQualityOk: true
url: "https://github.com/BradleyFarquharson/cohere-metal"
language: "Swift"
languages: ["Swift", "Metal"]
languagePcts: [56, 27]
topics: ["apple-silicon", "asr", "cohere", "metal", "speech-recognition", "swift", "transcription"]
stars: 200
forks: 24
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2026-12-08T02:43:08Z"
lastCommitAt: "2026-12-17T05:30:46Z"
status: "newborn"
tags: []
healthScore: 87
undervaluedScore: 25
maintainers: ["BradleyFarquharson", "viticci", "kishanhitk"]
openGraphImageUrl: "https://opengraph.githubassets.com/c971dd0ca69373b05bc849a9804aa2cfee5c093e4b18c50eda2c2b9470aa7451/BradleyFarquharson/cohere-metal"
---

# cohere-metal

[Cohere Transcribe 2.0 Nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) running on your Mac's GPU, on hand-written Metal kernels. There's no PyTorch, Core ML or MLX at runtime, unless you opt in to the [Neural Engine encoder](#the-neural-engine-encoder). It's Swift, about 1,000 lines of Metal, and one weights file.

On an M5 Pro it transcribes LibriSpeech test-clean at **397x real time** with a **1.77% word error rate**. That's the same accuracy as Cohere's own PyTorch code, and **5.9x faster**. A typical 6-second sentence comes back in about **15 ms**.

This is an unofficial port and isn't affiliated with Cohere. Cohere Labs made the model and released it under Apache 2.0.

## Results

LibriSpeech test-clean: 2,620 clips, 5.4 hours of read English speech. Measured on a MacBook Pro (M5 Pro, 24 GB, macOS 27.2) that was also running other apps. Each clip is timed from samples in memory to finished text, one clip at a time, with no batching.
