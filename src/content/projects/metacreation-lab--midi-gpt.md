---
repo: "Metacreation-Lab/MIDI-GPT"
name: "MIDI-GPT"
description: "GPT-2 transformer for controllable, multitrack symbolic music generation"
readmeQualityOk: true
url: "https://github.com/Metacreation-Lab/MIDI-GPT"
homepage: "https://metacreation-lab.github.io/MIDI-GPT/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [55, 40]
topics: ["computer-music", "cpp", "deep-learning", "generative-ai", "gpt2", "midi", "music-generation", "music-information-retrieval", "pybind11", "python"]
stars: 136
forks: 19
openIssues: 2
closedIssues: 8
watchers: 4
contributors: 4
recentReleases: 3
createdAt: "2025-01-10T16:50:29Z"
lastCommitAt: "2026-12-29T23:03:38Z"
lastReleaseAt: "2026-10-26T22:51:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 49
maintainers: ["DaoTwenty"]
openGraphImageUrl: "https://opengraph.githubassets.com/39c0d0c307520f93e00a700910c53a65f142ddad72a45057ffdb7fe99e93ca49/Metacreation-Lab/MIDI-GPT"
---

# midigpt

A transformer model for **computer-assisted multitrack music composition**.

- **Fill in missing bars** while preserving your existing arrangement
- **Generate new tracks** from scratch, conditioned on musical attributes
- **Steer the output** with attribute controls (note density, polyphony, note duration, and on `prism`/`expressive` also key, pitch range, pitch classes and genre), globally or per bar
- **Run a MIDI-GPT API server** over HTTP, with streaming, cancellation and several models in one process
- **One-line setup** — load pretrained models from HuggingFace Hub, no compiler needed

---

## Installation

```bash
pip install "midigpt[inference]"
```

Pre-built wheels for CPython 3.10–3.14 on Linux (x86_64), macOS (x86_64 + arm64), and Windows (AMD64). No compiler needed.

On Intel Macs, `midigpt[inference]` needs Python 3.12 or older: PyTorch stopped publishing macOS x86_64 wheels after 2.2, so it installs with `torch<2.3` and `numpy<2`.
