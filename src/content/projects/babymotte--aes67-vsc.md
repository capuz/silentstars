---
repo: "babymotte/aes67-vsc"
name: "aes67-vsc"
description: "A virtual AES67 sound card for linux"
readmeQualityOk: true
url: "https://github.com/babymotte/aes67-vsc"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["aes67", "aoip", "audio", "audio-over-ip", "pro-audio", "ravenna", "smpte-st-2110", "virtual-soundcard"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2024-09-18T20:17:39Z"
lastCommitAt: "2026-12-27T16:44:30Z"
lastReleaseAt: "2026-12-26T19:07:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 78
maintainers: ["babymotte", "dstepanek-github"]
openGraphImageUrl: "https://opengraph.githubassets.com/091fd78424fb0b5fd2c49d20499ce4fd69a05fed473ba3f871753139fdec3a56/babymotte/aes67-vsc"
---

# AES67 VSC

A virtual sound card for Linux that sends and receives [AES67](https://en.wikipedia.org/wiki/AES67) audio over IP, written in Rust. It exposes a fixed set of audio device channels, 64 inputs and 64 outputs by default, and a routing matrix in the web UI patches the channels of senders and receivers to them. The device is either a JACK client or a regular ALSA card provided by a small kernel module (see [Audio backends](#audio-backends)), so any JACK, PipeWire or ALSA application can play to the network or record from it. Everything is configured and monitored in the web UI.

The AES67 implementation itself is a standalone library, `aes67-rs`, that knows nothing about the audio system it is used with. The JACK and ALSA virtual sound cards are applications built on it.
