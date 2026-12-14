---
repo: "ServeurpersoCom/acemusic.cpp"
name: "acemusic.cpp"
description: "Portable C++17 implementation of ACE Music V1 Flash AI Music Generator using GGML. Text + lyrics in, stereo 48kHz MP3 or WAV out, with the plan and ABC score the model writes, and covers from a recording. Runs on CPU, CUDA, Metal, Vulkan."
readmeQualityOk: true
url: "https://github.com/ServeurpersoCom/acemusic.cpp"
language: "C++"
languages: ["C++"]
languagePcts: [69]
stars: 8
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-13T18:53:02Z"
lastCommitAt: "2026-12-14T19:50:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 26
maintainers: ["ServeurpersoCom"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b0103eacce3ec2badb76123028d507b5eac242e6428b8e86457a051e3185648/ServeurpersoCom/acemusic.cpp"
---

# acemusic.cpp

Local ACE Music V1 Flash song generation server with browser UI, powered
by GGML. A caption and lyrics in, complete stereo 48kHz songs out, with the
plan and the symbolic score the model wrote on the way.
Runs on CPU, CUDA, Metal, Vulkan.

The model is ACE Music v1 Flash by [ACE Music](https://acemusic.ai). Its
weights, and the GGUF conversions of them, are under the
[ACE Music v1 Flash Community License Agreement](https://huggingface.co/ACE-Music/ACE-Music-V1-Flash/blob/main/LICENSE),
not under the license of this code.

## Download models

Grab one GGUF of each type from Hugging Face and drop them in the
`models/` folder:

https://huggingface.co/Serveurperso/ACE-Music-V1-Flash-GGUF/tree/main

| Type | Pick one | Size |
|------|----------|------|
| Language model | ACE-Music-V1-Flash-lm-Q8_0.gguf | 2.09 GB |
| DiT | ACE-Music-V1-Flash-dit-Q8_0.gguf | 3.20 GB |
| Audio decoder | ACE-Music-V1-Flash-decoder-F32.gguf | 724 MB |
| Audio encoder (optional) | MERT-v2-FullSong-Q8_0.gguf | 902 MB |
| Transcriber (optional) | SheetSage2-Q8_0.gguf | 106 MB |
