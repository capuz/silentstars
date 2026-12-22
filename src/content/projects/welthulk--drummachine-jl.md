---
repo: "Welthulk/DrumMachine.jl"
name: "DrumMachine.jl"
description: "Step sequencer for drum practice in Julia: grooves, WAV export, Roland TD-27 recording and playback"
readmeQualityOk: true
url: "https://github.com/Welthulk/DrumMachine.jl"
homepage: "https://welthulk.github.io/DrumMachine.jl/"
language: "Julia"
languages: ["Julia"]
languagePcts: [97]
topics: ["drum-machine", "drums", "e-drums", "julia", "linux-audio", "midi", "music-practice", "roland", "step-sequencer", "td-27"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-14T19:08:56Z"
lastCommitAt: "2026-12-22T08:56:04Z"
lastReleaseAt: "2026-12-18T21:16:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 60
maintainers: ["Welthulk"]
openGraphImageUrl: "https://opengraph.githubassets.com/92804eed5f27b827aacb64ebbfe0070b3a98c3dfbb810919732dcaba5ab75263/Welthulk/DrumMachine.jl"
fundingLinks: ["GITHUB:https://github.com/Welthulk"]
---

# DrumMachine.jl

English | [Deutsch](https://github.com/Welthulk/DrumMachine.jl/blob/HEAD/README.de.md)

Step sequencer in Julia for drum practice: enter a groove, listen to it, export it as WAV and play along.

The interface is available in English and German (buttons *EN* / *DE* in the header; the default
follows the system language). The **?** button opens a short help, *Docs* the documentation.

## Installation

Tested on Linux with Julia 1.13, runs on Windows too (MIDI untested there; macOS: see [PLATFORMS.md](https://github.com/Welthulk/DrumMachine.jl/blob/HEAD/PLATFORMS.md)). You need a graphics driver with OpenGL (for GLMakie) and a
sound card. PortAudio is installed by Julia itself.

1. **Install Julia**, easiest with [juliaup](https://github.com/JuliaLang/juliaup):

   ```bash
   curl -fsSL https://install.julialang.org | sh
   ```

2. **Install DrumMachine** from the Julia package registry:

   ```bash
   julia -t auto -e 'using Pkg; Pkg.add("DrumMachine"); using DrumMachine; DrumMachine.run()'
   ```

   Your songs and WAV exports are then stored in `~/.local/share/DrumMachine/songs`.
