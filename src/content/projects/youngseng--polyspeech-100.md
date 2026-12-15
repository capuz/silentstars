---
repo: "YoungSeng/PolySpeech-100"
name: "PolySpeech-100"
description: "PolySpeech-100: A Large-Scale Benchmark for Speech Understanding Across 100+ Languages and Dialects (KDD 2026)"
readmeQualityOk: true
url: "https://github.com/YoungSeng/PolySpeech-100"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [77]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-23T09:13:51Z"
lastCommitAt: "2026-12-15T10:02:28Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 11
maintainers: ["YoungSeng"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9e9bab37b0bf1f377c60a183973c554553729e707849bcf624a00ec334e02f2/YoungSeng/PolySpeech-100"
---

# PolySpeech-100 Benchmark

Welcome to the **PolySpeech-100** Benchmark!

---

## 🏆 Leaderboard

Here is a quick glance at the top-performing models on the PolySpeech-100 benchmark. 

| Model | Type | Overall | High-Res | CN-Dialect | Low-Res |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Gemini-3-flash** | Closed-Source | **85.30** | **94.26** | **83.54** | **84.61** |
| **GPT-Audio-mini** | Closed-Source | 56.63 | 83.56 | 55.58 | 53.56 |
| **Whisper-v3 + Qwen2.5** | Pipeline | 53.86 | 83.74 | 62.62 | 48.12 |
| **Fun-Audio-Chat** | Open E2E (st2t) | 52.88 | 84.82 | 77.06 | 43.26 |

## Setup & Installation

```bash
git clone https://github.com/YoungSeng/PolySpeech-100
cd PolySpeech-100

# Create and activate conda environment
conda create -n PolySpeech-100-Env python=3.10 -y
conda activate PolySpeech-100-Env

# Install core dependencies
pip install pandas pyarrow tqdm huggingface_hub librosa soundfile torch transformers scipy
```

## Dataset Preparation

The PolySpeech-100 dataset is massive (~430 GB). To save bandwidth and time, we recommend downloading a specific language (e.g., English) for testing before downloading the entire benchmark.
