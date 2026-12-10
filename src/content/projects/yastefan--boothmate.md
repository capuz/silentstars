---
repo: "yastefan/boothmate"
name: "boothmate"
description: "Portable companion for grandMA3: MIDI controller mapping with feedback and read-only Pro DJ Link"
readmeQualityOk: true
url: "https://github.com/yastefan/boothmate"
homepage: "https://www.freudundlight.de/Boothmate/"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [70, 21]
topics: ["grandma3", "lighting", "midi", "osc", "prodjlink", "rust"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T16:16:41Z"
lastCommitAt: "2026-12-10T15:55:12Z"
lastReleaseAt: "2026-12-10T13:58:10Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 58
maintainers: ["claude", "yastefan"]
openGraphImageUrl: "https://opengraph.githubassets.com/164ca8e804f8a529f83894a1dd0b4481b3ae235b9b73b5c74f51473c31ef0b38/yastefan/boothmate"
---

# Boothmate

A portable companion for grandMA3. Boothmate connects MIDI controllers to grandMA3 with feedback, so buttons light up and motor faders move with the console, and reads tempo, beats, phrases and waveforms from Pioneer CDJs. It runs without installation, from the same USB stick as your show files, on macOS and Windows. It also runs headless on Linux, for example on a Raspberry Pi next to the console: you then use it from a laptop or tablet in the browser.

## Why

At a concert the console is usually already there, and you want to add a MIDI controller: a few more faders, or a second place to work. In a club the front of house is often packed: people, glasses, bottles. A command wing next to a spilled drink is expensive, a MIDI controller is quickly replaced. And where no console fits, a laptop with grandMA3 onPC and a small controller usually still does.

Connecting a MIDI controller to grandMA3 is a chore, though. The built-in MIDI remotes only receive: pads don't show what is running, motor faders stay put on a page change, and every control is a line in a remote table. Boothmate takes that over:
