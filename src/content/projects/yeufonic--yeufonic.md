---
repo: "yeufonic/yeufonic"
name: "yeufonic"
description: "A fully featured interface for YuE2: cover a recording or write a song from a prompt, edit the score, add harmonies, extract stems, create a voice or import an RVC, create a LoRA, import them, export them, share them. Installs via Docker on Linux or Windows. or directly via an installer for Windows, Linux, and MacOS."
readmeQualityOk: true
url: "https://github.com/yeufonic/yeufonic"
homepage: "https://yeufonic.com"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [54, 31]
topics: ["lora-training", "music-generation", "yue2"]
stars: 81
forks: 8
openIssues: 5
closedIssues: 93
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-09-26T23:17:11Z"
lastCommitAt: "2026-12-15T16:55:40Z"
lastReleaseAt: "2026-10-02T17:23:25Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 41
maintainers: ["dynamohum"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c9032c2fc63636dddc7be313ce4380cbf718caf74c530691c089c3a4f788d1c/yeufonic/yeufonic"
discussionCount: 4
---

---

A web interface for [YuE2](https://github.com/multimodal-art-projection/YuE), the open music
model. Write a song from a prompt, or cover your own recording. Create a local LoRA trained on 
a corpus of music. Edit the score either way, then pull the stems out of the result.

- **Song from a prompt:** write a score plan from a style and lyrics, edit it, render it.
- **Choose your engine:** ComfyUI with the YuE2 nodes, or yue2.cpp (GGUF) for smaller GPUs.
- **Cover a recording:** transcribe your song, change its melody and chords, render a new version. Or cover one of your own takes, with its score and words.
- **Instrumentals:** build the structure section by section, or play a recording's score.
- **Record a tune:** sing, hum or play one on an instrument, and expand a few bars into a whole song.
- **MIDI import for covers and instrumentals:** MIDI editing with piano roll and sf2.
- **Style LoRAs:** use published ones, or, with the ComfyUI engine, train your own from a folder of songs.
- **Recorded voices:** train a voice from your own singing or a corpus's singer, and have any take sung in it (Docker and Windows); see [Recorded voices](#recorded-voices).
