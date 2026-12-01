---
repo: "marselnenaj/tiny-voca-de"
name: "tiny-voca-de"
description: "Small German conversational text-to-speech: two voices in 20 MB, 270x real time on a CPU. Built on tiny-voca."
readmeQualityOk: true
url: "https://github.com/marselnenaj/tiny-voca-de"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["cpu", "deutsch", "german", "onnx", "speech-synthesis", "text-to-speech", "tiny-voca", "tts"]
stars: 30
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-12-01T10:08:35Z"
lastCommitAt: "2026-12-01T21:35:30Z"
lastReleaseAt: "2026-12-01T21:50:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 21
maintainers: ["n4ze3m", "marselnenaj"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fc6eb41c91882d6b22a3027266da98b4872f9ac0cf15f373edfb17bfb860459/marselnenaj/tiny-voca-de"
fundingLinks: ["GITHUB:https://github.com/marselnenaj"]
---

# tiny-voca-de

**A German text-to-speech model that fits in 20 MB and speaks 270 times faster than real time on a CPU.**

Two voices, 4.5 million parameters, no GPU and no cloud. It was trained on conversation, so it sounds like
someone talking to you and not like an audiobook.

Ein deutsches Text-to-Speech-Modell in 20 MB, auf der CPU 270-mal schneller als Echtzeit, ohne Grafikkarte und ohne
Cloud. Es klingt, als würde jemand mit dir reden.

Listen: [comparison video](https://github.com/marselnenaj/tiny-voca-de/releases/download/v0.1.0/demo-piper-vs-tiny-voca-de.mp4)
(Piper medium first, then tiny-voca-de) ·
[`DE-F` sample](https://github.com/marselnenaj/tiny-voca-de/releases/download/v0.1.0/sample-DE-F.wav) ·
[`DE-M` sample](https://github.com/marselnenaj/tiny-voca-de/releases/download/v0.1.0/sample-DE-M.wav)

| | tiny-voca-de | Piper medium |
|---|---|---|
| Size | **20 MB for both voices** | 63 MB per voice |
| Text to audio, 4 CPU threads | **270x real time** | 58x |
| Text to audio, 1 CPU core | **124x real time** | 20x |
| Parameters | **4.5 million** | about 16 million (from its file size) |
| Word errors (Whisper, unseen sentences) | **5.4 %** | 8.5 to 10.8 % |
