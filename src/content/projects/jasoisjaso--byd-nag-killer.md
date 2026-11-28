---
repo: "jasoisjaso/byd-nag-killer"
name: "byd-nag-killer"
description: "Android app for the BYD Sealion 7's own screen. Keeps driver monitoring and the other nags switched off at every start, sets the seat fans or heat, recalls seat positions, and logs trips and charging. No root."
readmeQualityOk: true
url: "https://github.com/jasoisjaso/byd-nag-killer"
language: "Java"
languages: ["Java"]
languagePcts: [92]
topics: ["adb", "android", "byd", "dilink", "driver-monitoring", "sealion-7"]
stars: 15
forks: 3
openIssues: 5
closedIssues: 4
watchers: 5
contributors: 2
recentReleases: 10
createdAt: "2026-10-18T09:44:04Z"
lastCommitAt: "2026-11-28T12:07:56Z"
lastReleaseAt: "2026-11-13T05:53:57Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 46
maintainers: ["jasoisjaso", "m1ckyb"]
openGraphImageUrl: "https://opengraph.githubassets.com/cad8a192b51e5d3b3bbeb826830587a47017420172cf173a87671c972117c7de/jasoisjaso/byd-nag-killer"
---

# Nag Killer for BYD Sealion 7

An Android app that runs on the car's screen and keeps the nags you don't want switched off,
every time you start the car. It can also put your seat fans or seat heat on for you at every
start, move the driver's seat to a saved position in one tap, and it keeps a log of your
trips and charges and a battery health figure
([see below](#trips-charging-and-health)).

It can turn off:

* Driver monitoring (DMS), the fatigue and distraction alerts from the steering column camera
* Lane assist, the steering nudges and lane departure buzz
* The speed limit chime
* Child detection, the "child left in the car" alarm
* Emergency braking (AEB)
* Cross traffic brake (FCTB, "front lateral approach braking" in the car menu)
* Emergency lane keeping (ELKA)

The last four are safety systems. They're left alone unless you turn them on, the app asks you
to confirm, and they're not on the quick button unless you add them.
