---
repo: "odoare/Mechanodd"
name: "Mechanodd"
description: "Polyphonic physical-modelling synthesizer"
readmeQualityOk: true
url: "https://github.com/odoare/Mechanodd"
homepage: "https://fx-mechanics.com"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["membrane", "multieffects", "physical-model", "physical-modeling", "physical-modeling-synthesis", "physical-modelling", "physical-models", "plate", "resonator", "stiffness"]
stars: 54
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-05-31T20:18:24Z"
lastCommitAt: "2026-12-19T09:20:24Z"
lastReleaseAt: "2026-12-11T10:39:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 31
maintainers: ["odoare"]
openGraphImageUrl: "https://opengraph.githubassets.com/88a1e1f762ea9a05e6e522b6dd4ba48398a97a864dc2a0ca8c28c69da6df008e/odoare/Mechanodd"
---

# MechanOdd

**MechanOdd** is a polyphonic physical-modelling synthesizer plugin (VST3, CLAP and AU) built with JUCE. It synthesizes sound by exciting simulated mechanical resonators (strings, plates, membranes, and beams) and routing the results through a feedback matrix, effects chains, and a modulation engine.

---

## Table of Contents

1. [Concept](#concept)
2. [Signal Flow](#signal-flow)
3. [User Interface](#user-interface)
   - [Sources](#sources)
   - [Resonators](#resonators)
   - [Feedback Matrix](#feedback-matrix)
   - [Effects](#effects)
   - [Modulation](#modulation)
   - [Top Bar](#top-bar)
4. [Resonators: DSP and Mathematics](#resonators-dsp-and-mathematics)
   - [Waveguide String](#waveguide-string)
   - [Plate](#plate)
   - [Membrane](#membrane)
   - [Beam / String (Modal)](#beam--string-modal)
5. [Feedback Matrix: Routing and Gain Encoding](#feedback-matrix-routing-and-gain-encoding)
6. [Modulation Engine](#modulation-engine)
7. [Effects](#effects-1)
8. [Under FxmeNet](#under-fxmenet)
9. [Installing](#installing)
10. [Building](#building)
11. [Licence](#licence)

---
