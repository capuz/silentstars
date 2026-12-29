---
repo: "redeian/capy-nano-tts"
name: "capy-nano-tts"
description: "Capy Nano TTS — a 0.8M-parameter Thai-first text-to-speech model: 3.6 MB, 4 voices, 264× real-time on CPU."
originalDescription: "Capy Nano TTS — a 0.8M-parameter Thai-first text-to-speech model: 3.6 MB, 4 voices, 264× real-time on CPU."
descriptionLang: "th"
readmeQualityOk: true
url: "https://github.com/redeian/capy-nano-tts"
homepage: "https://redeian.github.io/capy-nano-tts/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["code-switching", "cpu", "edge-ai", "pytorch", "small-models", "text-to-speech", "thai", "tts"]
stars: 27
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-22T23:09:13Z"
lastCommitAt: "2026-12-29T15:43:18Z"
lastReleaseAt: "2026-12-29T02:21:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 39
maintainers: ["redeian"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5b54b368dda5bb8d4d38fb9b7be06fcb7fd3762c626ad97ee30a9be34bddb8b/redeian/capy-nano-tts"
---

# Capy Nano TTS

**A project from [Mark Digital Academy](https://markdigitalacademy.com)**

**v0.2.5 · 0.99 MB ONNX INT8_MIN · clean license Apache‑2.0 · Thai voices: 2 voices (ชายหนุ่มใส — default / หญิงใส)**

> **v0.2.5 — B3 female HF -8 dB vocoder fine-tune + INT8_MIN (2026-12-29):** the default web demo and model use `docs/model/capy_nano_tts_stream_int8_min_perrow.onnx` (**992,441 bytes**, SHA-256 `4e7fd0e3…`, **804,671 params** in the 2-voice export). The predictor is frozen; only the vocoder was fine-tuned for clarity, with no Vocos/Mini-Vocos, no distillation, and no new runtime dependency. The file is the standard exporter **INT8_MIN** hybrid; the `_perrow` filename is retained for v0.2.4 compatibility. The website's default voice is **ชายหนุ่มใส (`clean_male`)**; หญิงใส remains selectable. The file needs **`chunk_init=36`** (then +8 per step; 8-phoneme lookahead) to preserve quality. **Download the complete package** [v0.2.5 release](https://github.com/redeian/capy-nano-tts/releases/tag/v0.2.5) — model + voices + vocab + dependencies + offline demo + guides. Details: [V025_B3_HF.md](https://github.com/redeian/capy-nano-tts/blob/HEAD/V025_B3_HF.md).
