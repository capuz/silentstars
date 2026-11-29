---
repo: "pob31/go.dot"
name: "go.dot"
description: "Show control, AV media server and real-time data processor (under construction)"
readmeQualityOk: true
url: "https://github.com/pob31/go.dot"
language: "C++"
languages: ["C++"]
languagePcts: [87]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-08-30T21:58:07Z"
lastCommitAt: "2026-11-29T12:22:26Z"
lastReleaseAt: "2026-10-20T14:55:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 55
maintainers: ["pob31"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d9848cb8240f7ce9744e4fc31b01027525a122a66f5ccd7065b054e0f4ab4e4/pob31/go.dot"
fundingLinks: ["GITHUB:https://github.com/pob31"]
---

# Go.dot

A cross-platform show control application for theatre, dance and live music.

## Project Overview

Go.dot is a cue list that carries audio and video, holds live parameter
bindings during a show, and acts as the conductor for a family of specialised
processors (WFS-DIY, XOA/Tight-WFS, S21-HiJack) that it commands but does not
contain.

Three ancestors, one synthesis: **QLab** for the cue list, fades, chaining and
operator ergonomics; **Ableton Live** for hands on parameters while material
runs (the binding layer, not clip launching); **Chataigne** for computation on
protocol streams — the control-rate dataflow graph. The engine is headless and
every client, including the desktop UI, is an equal peer over OSCQuery. Audio
playback is [Tracktion Engine](https://github.com/Tracktion/tracktion_engine):
Go.dot owns time, TE is a sample-accurate polyphonic player with a plugin graph.

It is **not** a DAW, not a lighting console, and not a spatial renderer.

The specification lives in `docs/`, and it is the spec — not background reading:
