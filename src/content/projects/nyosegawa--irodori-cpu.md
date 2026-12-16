---
repo: "nyosegawa/irodori-cpu"
name: "irodori-cpu"
description: "A fast runtime for Irodori-TTS that runs on CPU alone. Also works on Muse."
originalDescription: "CPU だけで動く Irodori-TTS 向けの高速ランタイム。Muse でも使えます / A fast CPU-only runtime for Irodori-TTS v5 that works on Muse"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/nyosegawa/irodori-cpu"
language: "C++"
languages: ["C++"]
languagePcts: [88]
topics: ["avx512", "cpu", "irodori-tts", "japanese", "muse", "speech-synthesis", "text-to-speech", "tts"]
stars: 258
forks: 30
openIssues: 3
closedIssues: 8
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-12-12T05:28:48Z"
lastCommitAt: "2026-12-16T02:12:19Z"
lastReleaseAt: "2026-12-14T19:41:05Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 84
undervaluedScore: 30
maintainers: ["nyosegawa", "idunafu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1493538800/42b0180b-e032-45bd-a85c-1a6f233bc06e"
---

A fast runtime for Irodori-TTS that runs on CPU alone. Also works on Muse.

  Japanese · <a href="README.en.md">English</a>

irodori-cpu is a program that runs the v5-Small and v5-Small-MF Japanese speech synthesis models from [Irodori-TTS](https://github.com/Aratako/Irodori-TTS) on computers without a GPU. It can read text aloud in the voice of a recorded speaker, or you can specify the voice and speaking style in words.

- **Fast on CPU alone.** On a 4 vCPU AMD EPYC, v5-Small-MF produces 11 seconds of audio in 1 second. Even with `f32` precision it produces 3.6 seconds of audio per second, about 9.5 times faster than running speech.cpp on CPU.
- **Works as a single binary.** Python and CUDA are not required. The model is downloaded the first time you use it.
- **Can be used in place of speech.cpp's worker.** It exchanges data using the same JSON Lines as `speech worker`, and the model files and voice files are shared as well.
- **Verified against the official implementation.** The output of each stage, from text normalization to audio, is compared with the official implementation.
