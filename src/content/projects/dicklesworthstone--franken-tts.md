---
repo: "Dicklesworthstone/franken_tts"
name: "franken_tts"
description: "Pure-Rust, memory-safe, CPU-only runtime for Qwen3-TTS zero-shot voice cloning: no Python, no ML framework, no GPU. Verified seam-by-seam against the PyTorch oracle, with the model's hidden 15-step residual-code microdecoder as the primary optimization target (per-depth int8 ships today; hot-pack and speculative FrankenMTP still ahead)."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/franken_tts"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["cpu", "memory-safe", "qwen", "rust", "speech-synthesis", "text-to-speech", "tts", "voice-cloning", "zero-shot"]
stars: 49
forks: 9
openIssues: 8
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-06T02:52:18Z"
lastCommitAt: "2026-11-30T19:29:05Z"
lastReleaseAt: "2026-08-13T02:55:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 32
maintainers: ["Dicklesworthstone", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1324669155/a12323b4-b2b2-415a-9a08-2395784c0c9b"
---

# franken_tts

**A pure-Rust, memory-safe, CPU-only runtime for one text-to-speech model: [Qwen3-TTS-12Hz-0.6B-Base](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-0.6B-Base). Zero-shot voice cloning with no Python, no ML framework, and no GPU at inference.**

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/Dicklesworthstone/franken_tts/main/install.sh | bash

# macOS / Linux, via Homebrew
brew install dicklesworthstone/tap/franken-tts
```

```powershell
# Windows
& ([scriptblock]::Create((irm "https://raw.githubusercontent.com/Dicklesworthstone/franken_tts/main/install.ps1"))) -EasyMode
```

Sibling of [franken_ocr](https://github.com/Dicklesworthstone/franken_ocr) and franken_whisper: one fixed model revision, model-specific kernels, and no pretense of being a general speech framework.

---
