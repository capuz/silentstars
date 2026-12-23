---
repo: "sayak-brm/espeakng-python"
name: "espeakng-python"
description: "An eSpeak NG TTS binding for Python3."
readmeQualityOk: true
url: "https://github.com/sayak-brm/espeakng-python"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["tts", "espeak", "espeak-ng", "espeak-tts-binding", "python", "python3"]
stars: 17
forks: 7
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 8
recentReleases: 1
createdAt: "2016-09-28T10:45:11Z"
lastCommitAt: "2026-12-23T10:41:12Z"
lastReleaseAt: "2026-12-23T10:41:20Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 75
undervaluedScore: 48
maintainers: ["sayak-brm", "claude", "thelabcat"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba2341d2a3edc60d2f4610bdcb0c803e22bb7f1657426c8abc1282b4323f4e11/sayak-brm/espeakng-python"
---

# eSpeak NG TTS Bindings for Python3

Copyright 2016-2026 [Sayak B](https://sayakb.com/). Licenced under
[GNU GPLv3](https://opensource.org/licenses/GPL-3.0).

## Requirements

The default `backend="auto"` uses `espeakng-loader` when it is installed and
can serve the request, and otherwise falls back to the `espeak-ng`
command-line program. You can force a specific backend with `backend="loader"`
or `backend="cli"`.

The loader wheels currently support x86-64 and ARM64 Windows, Linux, and macOS.
The CLI backend requires the `espeak-ng` program to be installed and available
on `PATH`.

### Loader backend playback requirements

The bundled eSpeak NG library has no audio output of its own, so the loader
backend synthesizes a WAV file and plays it with a player that ships with the
operating system:

| Platform | Player                                                    |
|----------|-----------------------------------------------------------|
| Windows  | built in (`winsound`), nothing to install                 |
| macOS    | `afplay`, installed with macOS                            |
| Linux    | the first of `pw-play`, `paplay` or `aplay` found on `PATH` |
