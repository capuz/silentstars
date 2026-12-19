---
repo: "odoare/ModalDish"
name: "ModalDish"
description: "Audio plugin, modeling of a plate of arbitrary shape, solved by finite elements"
readmeQualityOk: true
url: "https://github.com/odoare/ModalDish"
homepage: "https://fx-mechanics.com"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["acoustics", "audio-plugin", "audiounit", "cymbal", "digital-audio", "gong", "linux-audio", "physical-modeling", "plate", "vst"]
stars: 26
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-07-17T07:54:35Z"
lastCommitAt: "2026-12-19T09:20:24Z"
lastReleaseAt: "2026-12-11T10:41:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 19
maintainers: ["odoare"]
openGraphImageUrl: "https://opengraph.githubassets.com/b495d8f8213f3196ab6649cbc1aeba5f058f4148b8419bab2c8e9008acc31db9/odoare/ModalDish"
---

# ModalDish

[Demo video](https://youtu.be/EDX9046LzlA) · [Download the latest release](https://github.com/odoare/ModalDish/releases) · [FX-Mechanics](https://fx-mechanics.com)

ModalDish is an audio plugin based on a physical model of a plate of arbitrary shape, solved by finite elements. It can be played as an instrument (strike it) or used as an effect (feed it audio).

The principle is to draw a shape, cut its border into segments and give each one a boundary condition, press *Compute*, and the plugin solves the plate's eigenmodes and turns them into a bank of resonant filters. From there it is an instrument or effect: hit it with the mouse, play it from MIDI, or send a signal through it.

This is a physically modelled structure. Nothing is sampled and nothing is convolved. The plate exists as a set of modes that the geometry actually produced, so moving the strike point, the pickup, the tension or the damping changes the sound the way it would change a real plate.
