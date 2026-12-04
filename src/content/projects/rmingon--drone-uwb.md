---
repo: "rmingon/drone-uwb"
name: "drone-uwb"
description: "Quadcopter that locates itself to ~10 cm indoors without GPS: ESP32 + DW1000 UWB time-of-flight ranging, self-surveying anchors, Bun server and Vue/TresJS 3D interface."
readmeQualityOk: true
url: "https://github.com/rmingon/drone-uwb"
homepage: "https://hackaday.io/project/207481-drone-uwb-gps-free-indoor-positioning-with-uwb"
language: "C++"
languages: ["C++"]
languagePcts: [67]
topics: ["arduino", "diy", "kicad", "pcb", "drone", "dw1000", "esp32", "indoor-positioning", "open-hardware", "quadcopter"]
stars: 15
forks: 9
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-02-12T07:57:53Z"
lastCommitAt: "2026-12-04T19:56:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 59
undervaluedScore: 59
maintainers: ["rmingon", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/71eae822b51c3145f98cd78eecdacc4b5b800a6d32646b92c2d5b19a4cba0340/rmingon/drone-uwb"
---

# AUTOMATIC DRONE FLY PROJECT

**A quadcopter that knows where it is, to the centimetre, without GPS.**

Ultra wide band anchors on the ground, a tag on the drone, and time of flight
ranging between them.

### Demos

[First flight](https://youtube.com/shorts/m3bDPPfCCp4?feature=share) ·
[With motors](https://youtube.com/shorts/Sa2Nf204R9k?feature=share) ·
[Ready to fly](https://www.youtube.com/shorts/XvAniwky4LE?feature=share)

---

## How it works

GPS stops at the door and drifts by metres. Ultra wide band does not: a DW1000
timestamps a radio pulse to 15.65 picoseconds, which is 4.7 mm of flight time.
Measure the round trip between two radios and you get a distance, not a guess
from signal strength.

### The ranging cycle

Anchors are chained. A tag walks the whole chain on every cycle and comes out
with one distance per anchor:
