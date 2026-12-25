---
repo: "artdoesstuff/Wauvio-CPP"
name: "Wauvio-CPP"
description: "A header-only C++17 library for creating audio, music, SFX, and Japanese vocals programmatically — prioritising full flexibility, customisability, and the tools needed for (almost) every kind of audio workload, from raw DSP to mastered multi-format output."
readmeQualityOk: true
url: "https://github.com/artdoesstuff/Wauvio-CPP"
homepage: "https://artdoesstuff.github.io/Wauvio-CPP/"
language: "C++"
languages: ["C++"]
languagePcts: [99]
topics: ["audio", "audio-processing", "audio-programming", "cpp", "cpp-library", "cpp17", "cpp20", "cpp23", "cpp26", "digital-signal-processing"]
stars: 6
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 1
createdAt: "2026-04-20T11:43:42Z"
lastCommitAt: "2026-12-25T03:52:50Z"
lastReleaseAt: "2026-12-10T22:31:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 58
maintainers: ["artdoesstuff"]
openGraphImageUrl: "https://opengraph.githubassets.com/aadbab4be20f09be8fced3b6e5f52307514e4e19dc40ef7ed468e32c5362999d/artdoesstuff/Wauvio-CPP"
---

# Wauvio

A header-only C++17 audio engine: synthesis, a large instrument library, effects and mastering, MIDI and SoundFont playback, a procedural composer, a sound-effect designer and a Japanese singing-voice synthesiser. No dependencies to build or link.

**Documentation: [GitHub Pages](https://artdoesstuff.github.io/Wauvio-CPP/)**

## What's inside

| Module | Include | Purpose |
|---|---|---|
| Core | `wauvio.hpp` | Oscillators, envelopes, filters, FM and voices, sequencing, WAV export, playback |
| Music layer | `wauvio/ext.hpp` | Notes, arrangements, 440+ modeled instruments, sampling, 96 genre presets, `.winst` & `.wgp` preset formats |
| FX suite | `wauvio/fx.hpp` | EQ, dynamics, saturation, reverb, vocoder, mixer, loudness mastering (unified `fx::Effect` / `fx::Chain` with core FX) |
| MIDI | `wauvio/midi.hpp` | Load, restyle, render and write MIDI files, `.wmgp` MIDI genre presets |
| SoundFont | `wauvio/sf2.hpp` | Use `.sf2` files as instrument banks |
| Compose | `wauvio/compose.hpp` | Generate chords, melodies and full songs from a key, tempo and mood (`.wcp`), or around a tune you hum; edit the result as a `.wscore` |
