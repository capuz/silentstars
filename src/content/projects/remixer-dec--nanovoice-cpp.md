---
repo: "remixer-dec/NanoVoice.cpp"
name: "NanoVoice.cpp"
description: "on-device inference and realtime streaming of various small edge TTS models ported to GGML, for text-to-speech targeting ESP32 (ESP32S3+8mbSRAM)"
readmeQualityOk: true
url: "https://github.com/remixer-dec/NanoVoice.cpp"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [70, 27]
topics: ["edge-tts", "esp32-s3", "low-memory-inference", "on-device-inference", "on-device-tts", "esp32-tts"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-19T13:49:25Z"
lastCommitAt: "2026-12-22T08:51:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 62
undervaluedScore: 25
maintainers: ["remixer-dec"]
openGraphImageUrl: "https://opengraph.githubassets.com/b766a865cc1f93811aad83dcd96413ead6ba25ebc57c5565b8f9dc49d019a4ec/remixer-dec/NanoVoice.cpp"
---

# NanoVoice

Offline text-to-speech for microcontrollers and low-memory inference. NanoVoice
is a C++/GGML runtime for several compact TTS models, optimized for an ESP32-S3
with 8 MB of PSRAM and can be built for any platform for CPU inference. Inference
needs no Python and no network.

| Model | Languages and voices | Time to speech | RTF | Peak RAM, MB | Download, MB<br>model / lexicon | License |
| --- | --- | --- | --- | --- | --- | --- |
| [Inflect Atom v3](https://huggingface.co/remixerdec/Inflect-Atom-v3-GGUF) | English: x6 | 1.0 s cold, 0.5 s warm | 0.66–0.74 | 1.1–2.1 | 0.64 / 1.99 | Apache-2.0 |
| [Chotu-TTS v0.3](https://huggingface.co/remixerdec/Chotu-TTS-v0.3-GGUF) | English: x8 | 1.9 s cold, 1.2 s warm | 0.91–1.10<br>depending on voice | 2.5–3.0 | 0.75 / 1.99 | Apache-2.0 |
| [sanoTTS](https://huggingface.co/remixerdec/SanoTTS-GGUF)<br>tiny (26K)<br>nano (110K)<br>Piperlite (0.51M–1.83M) | English: x5<br>Russian: x3<br>Spanish: x1<br>Vietnamese: x1<br>Indonesian: x1 | <br>0.5 s<br>0.6 s<br>1.6 s | <br>0.32–0.33<br>0.45–0.63<br>1.5–1.9 | <br>0.4–0.7<br>0.6–0.9<br>1.3–2.0 | <br>0.04 / 0.52<br>0.11 / 0.26–0.41<br>0.34–1.12 / 0.03–0.52 | GPL-3.0 |
