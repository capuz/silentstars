---
repo: "shakfu/cyfaust"
name: "cyfaust"
description: "A cross-platform cython wrapper of the faust interpreter with rtaudio."
readmeQualityOk: true
url: "https://github.com/shakfu/cyfaust"
homepage: "https://shakfu.github.io/cyfaust/"
language: "C++"
languages: ["C++", "C"]
languagePcts: [48, 41]
topics: ["cython", "faust", "faust-dsp", "python", "rtaudio", "audio", "dsp"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 1
createdAt: "2023-12-28T12:12:32Z"
lastCommitAt: "2026-12-12T18:46:12Z"
lastReleaseAt: "2026-10-09T05:40:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 44
maintainers: ["shakfu"]
openGraphImageUrl: "https://opengraph.githubassets.com/07989c79ee3fbb04911cf374c5e4c8bf62983a68d8a95ba6ecb2d5c6c608a42e/shakfu/cyfaust"
---

# cyfaust

The cyfaust project provides a minimal, modular, self-contained, cross-platform [cython](https://github.com/cython/cython) wrapper of the [Faust](https://github.com/grame-cncm/faust) DSP language and the [RtAudio](https://github.com/thestk/rtaudio) cross-platform audio driver.

- **Dual Backends**: Interpreter (default, ~8MB) or LLVM JIT (~33MB, faster execution)

- **Box API**: Fully wrapped with both functional and object-oriented interfaces

- **Signal API**: Fully wrapped with both functional and object-oriented interfaces

- **Platform Support**: macOS, Linux, and Windows

- **Build Variants**: Dynamic (`libfaust.so|dylib`) and static (`libfaust.a|lib`)

- **Faust Version**: `2.95.5`

- **Documentation**: [cyfaust-docs](https://shakfu.github.io/cyfaust/)

## Installation

To install cyfaust with the faust interpreter backend (default):

```sh
pip install cyfaust
```

To install with the LLVM JIT backend:

```sh
pip install cyfaust-llvm
```

## Features

- Python-oriented cross-platform implementation of the [Faust](https://faustdoc.grame.fr/manual/embedding/) DSP language

- **Two backend options**:
