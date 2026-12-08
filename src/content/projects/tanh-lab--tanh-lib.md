---
repo: "tanh-lab/tanh-lib"
name: "tanh-lib"
description: "https://tanh-lab.github.io/tanh-lib/"
readmeQualityOk: true
url: "https://github.com/tanh-lab/tanh-lib"
language: "C++"
languages: ["C++"]
languagePcts: [93]
stars: 6
forks: 1
openIssues: 10
closedIssues: 22
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2025-08-22T15:45:04Z"
lastCommitAt: "2026-12-08T17:45:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 76
maintainers: ["vackva", "faressc"]
openGraphImageUrl: "https://opengraph.githubassets.com/6171a54713235f2bb50d248f1333f31d1fa6f27116fe50903b3d76dd5e03aded/tanh-lab/tanh-lib"
---

# tanh-lib

Modular, real-time-safe C++20 audio library. Independently buildable components,
all in namespace `thl`:

- **tanh::Core** -- Dispatcher, Logger (with a real-time path), RCU, lock-free
  queue, generic buffers, header-only WAV decoder, a fixed-rate control loop
- **tanh::Parameters** -- what a parameter is (definition, range, modulation
  scope) and the lookup errors, shared by State and Modulation (built with either)
- **tanh::State** -- hierarchical parameter storage with RCU lock-free reads and
  JSON serialization
- **tanh::DSP** -- processors, effects, filters, sample player / looper, slicing,
  pitch banks, granular engine, Rings resonator model (also available alone as
  `tanh::Resonator`), transport clocks
- **tanh::Modulation** -- modulation matrix with change-point sub-blocking; reads
  any host's parameters; records and loops motion
- **tanh::AudioIO** -- audio device I/O over miniaudio (desktop, iOS, Android) on the backends
  you choose, multitrack recording and export
- **tanh::Net** -- networking: UDP, OSC 1.0 with a State bridge, verified HTTPS
  asset delivery (off by default)
- **tanh::Midi** -- MIDI 1.0 and MIDI 2.0 as Universal MIDI Packets, device…
