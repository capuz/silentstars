---
repo: "kantiai/kanti-tts"
name: "kanti-tts"
description: "English text to speech in 254 KB, engine included. Plain C99."
readmeQualityOk: true
url: "https://github.com/kantiai/kanti-tts"
homepage: "https://kantiai.com/"
language: "C"
languages: ["C"]
languagePcts: [98]
topics: ["c99", "embedded", "esp32-s3", "on-device", "text-to-speech", "tts", "webassembly"]
stars: 81
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-12-27T08:41:03Z"
lastCommitAt: "2026-12-29T18:01:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 16
maintainers: ["sarebots", "nicocesar"]
openGraphImageUrl: "https://opengraph.githubassets.com/3856de9924c8d5174d275e54449261c5795f45e862a901f8b8bd193a22c2774c/kantiai/kanti-tts"
---

# Kanti Tiny

**English text to speech in 254 KB, engine included.** Plain C99, no memory allocation, 24 kHz sound, Apache-2.0.

| Press play | |
|---|---|
| [▶ I do the visual design, my partner does the technical design.](https://kantiai.com/?sample=bench-2#listen) | [WAV](https://github.com/kantiai/kanti-tts/blob/HEAD/samples/visual-design.wav) |
| [▶ Leave the switch in the off position until all the cables are plugged in safely.](https://kantiai.com/?sample=fresh-3#listen) | [WAV](https://github.com/kantiai/kanti-tts/blob/HEAD/samples/power-switch.wav) |
| [▶ Type your own sentence](https://kantiai.com/#try) | runs in your browser |

## Say something

On macOS or Linux, have a C99 compiler (Clang or GCC) and GNU Make (`make`) installed before going offline. Get the code:

```sh
git clone https://github.com/kantiai/kanti-tts
cd kanti-tts
```

Then, in that folder, next to [`Makefile`](https://github.com/kantiai/kanti-tts/blob/HEAD/Makefile):

```sh
make kanti
./kanti "Your coffee is ready." kanti.wav
make test
```
