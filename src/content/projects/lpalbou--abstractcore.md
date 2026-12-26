---
repo: "lpalbou/AbstractCore"
name: "AbstractCore"
description: "Build your app on AI capabilities, not on providers. AbstractCore is one abstraction layer over open-source and cloud models: it understands and generates text, images, voice, music, video and 3D, so you design once and never deal with how each capability is wired."
readmeQualityOk: true
url: "https://github.com/lpalbou/AbstractCore"
homepage: "https://www.abstractcore.ai"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [69, 25]
topics: ["ai", "llm", "embeddings", "abstractframework", "anthropic", "generative-ai", "huggingface", "image-generation", "local-llm", "mcp"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-09-23T12:45:51Z"
lastCommitAt: "2026-12-26T11:58:34Z"
lastReleaseAt: "2026-05-07T00:16:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 64
maintainers: ["lpalbou"]
openGraphImageUrl: "https://opengraph.githubassets.com/64601394e7fc64fbc091d5927cd76d28ba2f8d6b8e830ca841ad8ada3844fdab/lpalbou/AbstractCore"
---

# AbstractCore

Unified LLM Interface
> Write once, run everywhere

What's new in 2.44.0: AbstractCore recommends a sound-effect model, MOSS-SoundEffect v2.0 (Apache-2.0) on AbstractMusic's own PyTorch runtime: `output.sound` recommends `moss-soundeffect` with `OpenMOSS-Team/MOSS-SoundEffect-v2.0`, 0.1 to 30 s of 48 kHz sound from an English or Chinese description, with a negative prompt. Like music it is applied by you (`abstractcore config set-default output.sound --provider moss-soundeffect --model OpenMOSS-Team/MOSS-SoundEffect-v2.0`, then `abstractcore models download moss-soundeffect OpenMOSS-Team/MOSS-SoundEffect-v2.0`), recommended on a GPU from a 24 GB Mac or a 16 GB NVIDIA GPU (its memory is measured on Apple MPS); `abstractcore models recommendations` gains the `sound` capability. Requires `abstractmusic>=0.7.0`. See [CHANGELOG.md](https://github.com/lpalbou/AbstractCore/blob/HEAD/CHANGELOG.md#2440---2026-12-26).
