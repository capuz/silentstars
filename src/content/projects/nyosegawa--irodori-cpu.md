---
repo: "nyosegawa/irodori-cpu"
name: "irodori-cpu"
description: "A fast runtime for Irodori-TTS that runs on CPU alone; it also works on Muse / A fast CPU-only runtime for Irodori-TTS v5 that works on Muse"
originalDescription: "CPU だけで動く Irodori-TTS 向けの高速ランタイム。Muse でも使えます / A fast CPU-only runtime for Irodori-TTS v5 that works on Muse"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/nyosegawa/irodori-cpu"
language: "C++"
languages: ["C++"]
languagePcts: [91]
topics: ["avx512", "cpu", "irodori-tts", "japanese", "muse", "speech-synthesis", "text-to-speech", "tts"]
stars: 59
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-12T05:28:48Z"
lastCommitAt: "2026-12-12T18:52:01Z"
lastReleaseAt: "2026-12-12T07:19:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 19
maintainers: ["nyosegawa"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1493538800/42b0180b-e032-45bd-a85c-1a6f233bc06e"
---

A fast runtime for Irodori-TTS that runs on CPU alone. It also works on Muse.

  Japanese · <a href="README.en.md">English</a>

irodori-cpu runs the v5-Small and v5-Small-MF versions of the Japanese speech synthesis model [Irodori-TTS](https://github.com/Aratako/Irodori-TTS) on computers without a GPU. It can read text aloud in the voice of a reference audio clip, and you can also specify the voice and speaking style in words.

- **Fast on CPU alone.** On a 4 vCPU AMD EPYC, v5-Small-MF generates 2.2 seconds of audio per second of processing. That is 5.8 times faster than running speech.cpp on CPU. With `--precision int8`, it generates 4.0 seconds of audio.
- **Works as a single binary.** Python and CUDA are not required. The model is downloaded automatically the first time it is used.
- **Compatible with the speech.cpp worker format.** It uses the same JSON Lines as `speech worker`, and voice files are shared.
- **Checked against the official implementation.** The output of each stage, from text normalization to audio, is compared with the official implementation.
