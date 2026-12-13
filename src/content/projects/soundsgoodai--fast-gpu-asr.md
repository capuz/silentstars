---
repo: "SoundsGoodAI/fast-gpu-asr"
name: "fast-gpu-asr"
description: "High-throughput batched ASR for NVIDIA GPUs. Run Zipformer and NVIDIA NeMo Parakeet models through one Python API with TensorRT, custom CUDA plugins, GPU beam search, and word timestamps - up to 25,000 RTFx on B300."
readmeQualityOk: true
url: "https://github.com/SoundsGoodAI/fast-gpu-asr"
homepage: "https://pypi.org/project/fast-gpu-asr/"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["automatic-speech-recognition", "cuda", "hpc", "nvidia-gpu", "parakeet-tdt-0-6b-v3", "python3", "tensorrt", "zipformer", "asr"]
stars: 62
forks: 4
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2026-07-24T02:34:08Z"
lastCommitAt: "2026-12-13T19:21:49Z"
lastReleaseAt: "2026-10-07T08:59:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 12
maintainers: ["videodanchik", "julianmack-cohere"]
openGraphImageUrl: "https://opengraph.githubassets.com/39f4e0a1c12956c3960a66af15c97d97d8b7bdc08f2e2748b0a338eee70e3d43/SoundsGoodAI/fast-gpu-asr"
---

# Fast GPU ASR

**Zipformer and Parakeet. Built for speed.**

Batched offline speech recognition for NVIDIA GPUs. Raw audio in, text and word
timestamps out, through one Python API. TensorRT engines, native CUDA plugins,
and GPU beam search handle inference; no NeMo or k2 installation is needed.

## Batched speech recognition at up to 25,000 RTFx on B300

**RTFx** = total audio duration / total inference time: throughput, not request latency.
Each configuration processes **157.8 hours of audio across seven English datasets**.

**FP16, decoder beam 6:**
