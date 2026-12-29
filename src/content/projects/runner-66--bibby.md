---
repo: "runner-66/bibby"
name: "bibby"
description: "A real-time time-stretch, pitch-shift and formant engine."
readmeQualityOk: true
url: "https://github.com/runner-66/bibby"
language: "C++"
languages: ["C++"]
languagePcts: [57]
topics: ["audio", "audio-dsp", "audio-processing", "cpp", "cpp17", "cpp17-library", "dj-tools", "pitch-shift", "real-time", "real-time-audio"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-18T16:30:55Z"
lastCommitAt: "2026-12-29T00:14:08Z"
lastReleaseAt: "2026-12-27T18:53:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 34
maintainers: ["runner-66"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e2216168f79eae5adb0984efe9d551060acdf907d608fc151c606bbdc163d41/runner-66/bibby"
---

# Bibby

A real-time time-stretch, pitch-shift and formant engine. It is a pull-based resample source:
the engine asks the host for input through a callback and renders exactly the number of output
frames it is asked for.

- C++17, a handful of source files (`src/`, see the top of `source.h`) and a header-only FFT, no dependencies.
- C API (`include/bibby.h`), so Kotlin/JNI, Swift and JavaScript/wasm can all call it directly.
- `bibby_process` never allocates, locks or makes system calls. All memory is allocated in
  `bibby_create`, as one block, and a failed allocation is a NULL return in every build, with or
  without exceptions. `bibby_memory_size(channels, in_rate)` tells a host how much that is (a stereo
  source at 44.1 kHz takes 1.9 MB, at 96 kHz 3.6 MB, at 384 kHz 14 MB). A unit test counts `operator new` calls during processing and requires zero.
- Output is independent of the host block size and bit-identical between runs.
- Pitch changes and varispeed run through a 32-tap windowed sinc, flat to 18 kHz at 44.1 kHz. At
  the source pitch it is a plain copy.
