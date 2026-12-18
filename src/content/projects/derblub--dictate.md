---
repo: "derblub/dictate"
name: "dictate"
description: "Live, local dictation for Wayland: hold a key, speak, and the text lands in the focused field."
readmeQualityOk: true
url: "https://github.com/derblub/dictate"
homepage: "https://pushingpixels.at/creates/ki-beratung"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["command-palette", "cuda", "dictation", "gtk4", "linux", "niri", "rust", "speech-to-text", "voice-typing", "wayland"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-23T17:29:20Z"
lastCommitAt: "2026-12-18T21:21:55Z"
lastReleaseAt: "2026-12-13T21:17:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 63
maintainers: ["derblub"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1469086602/b1681656-1a8f-4752-a8b4-b9af8b3eb1f0"
fundingLinks: ["GITHUB:https://github.com/derblub"]
---

---

An overlay shows your words while you talk, and when you let go of the key, the final text lands reliably in the
focused field. Speech recognition runs entirely on your own machine and no audio ever leaves it:
Whisper on an NVIDIA GPU, or NVIDIA Parakeet on the CPU if you have no NVIDIA card. On top of dictation, dictate brings
text actions on the selection, a command palette and a read-only Linux diagnosis, each optional.

dictate targets the [niri](https://github.com/niri-wm/niri) compositor on Linux. With an NVIDIA GPU it runs Whisper on
CUDA (package `dictate`); on any other x86_64 machine it runs Parakeet on the CPU (package `dictate-cpu`, see
[Models and engines](#models-and-engines)). Other compositors are not supported yet, and there is no GPU backend for AMD
or Intel cards.

Features marked *since the next release* are on the `main` branch but not in the latest release (v0.3.2); the
[CHANGELOG](https://github.com/derblub/dictate/blob/HEAD/CHANGELOG.md) lists what each version has.
