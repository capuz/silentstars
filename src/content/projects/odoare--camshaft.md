---
repo: "odoare/Camshaft"
name: "Camshaft"
description: "Range wavetable synth plugin (VST3, CLAP, AU): turn any audio file into up to four wavetable oscillators, with a timing belt of cross-modulation, 16 modulators and built-in effects"
readmeQualityOk: true
url: "https://github.com/odoare/Camshaft"
homepage: "https://fx-mechanics.com"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["audio-plugin", "audio-unit", "clap", "clap-plugin", "cpp", "dsp", "fm-synthesis", "granular", "juce", "modulation"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-09T14:48:21Z"
lastCommitAt: "2026-12-18T22:25:46Z"
lastReleaseAt: "2026-12-11T10:34:44Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 41
maintainers: ["odoare"]
openGraphImageUrl: "https://opengraph.githubassets.com/584d4870c97168b643cd0bbdbe0f61b2bca2dfba6115ed2379937f264e84cc99/odoare/Camshaft"
---

# Camshaft

A range wavetable synth, by FX-Mechanics.

Video demo: [https://www.youtube.com/watch?v=vkWIArsaEtA](https://www.youtube.com/watch?v=vkWIArsaEtA)

Import an audio file, set up to four ranges on it, and play each range as a
wavetable at the pitch of the note: the whole range is one cycle of the wave,
whatever its length, so a slice of a voice, a drum loop or a field recording
becomes an oscillator. Each range (a "cam") has its own unison, two filters,
amp envelope, mix and effect sends. Sixteen modulators (LFOs, envelopes, drawn
curves) and the MIDI sources can drive any knob, including where each range
sits in the file, per voice. The cams can modulate each other (FM, ring, AM,
hard sync, vocoder, and opening modulation, which moves a cam's read position at
audio rate). Two effect chains and a master chain reuse the FxmeFX effects.

The audio is stored inside the session and the presets, so a patch never
depends on a file path. Without a file, a built-in source plays: a morph of
waveforms, or one of the samples that come with Camshaft (the "Built-in..."
menu).
