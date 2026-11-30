---
repo: "jamisonx-dev/fire-cfw-standalone-public"
name: "fire-cfw-standalone-public"
description: "FLAME custom firmware for the Akai Fire: completely self-contained standalone step sequencer, controller, and control surface with host protocol"
readmeQualityOk: true
url: "https://github.com/jamisonx-dev/fire-cfw-standalone-public"
language: "C"
languages: ["C", "Python"]
languagePcts: [64, 30]
stars: 5
forks: 1
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-10-16T18:49:04Z"
lastCommitAt: "2026-11-30T19:32:38Z"
lastReleaseAt: "2026-11-30T19:32:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 46
maintainers: ["jamisonx-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f62cdd1c38ed460da6ea45bd94a35f155b9e7ad8882f172f7e9b1a43c04ea42/jamisonx-dev/fire-cfw-standalone-public"
---

# Akai Fire FLAME: A Custom Firmware Project

-*Finally, exactly what I wanted this thing to be in the first place* - 

**The Akai Fire is now a standalone sequencer/controller/control surface, and includes:**

- internal clock with clock out and external sync 

- patterns, assignments, and settings saved internally to the device memory

- step sequencer with 32 tracks: 24 drum (single note and/or cc per step) and 8 melodic tracks (expands capability to 3 notes per step). 

- each individual sequencer track can be sent to any midi channel/note/cc by holding the green mute beside it and turning the knobs. 

- any sequencer track can be of any length from 1 to 128 steps, changable on the fly by pressing alt+the desired last step for that row. Tracks can stretch up to 8 pages in length if needed. [If switching to another pattern, the change will occur at the end of the current bar. In song mode, press the rightmost green pad in the bottom row for all 128 steps to be able to play out before the next section starts]

- automatically assigns notes played to the next empty sequencer track if record is enabled
