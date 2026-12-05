---
repo: "tetsu97/klipper-phase-correction"
name: "klipper-phase-correction"
description: "Step-timing phase correction for Klipper/Kalico: calibrates and cancels stepper motor harmonic errors with an accelerometer. Plugin, no firmware fork. Inspired by Prusa's phase stepping."
readmeQualityOk: true
url: "https://github.com/tetsu97/klipper-phase-correction"
language: "Python"
languages: ["Python"]
languagePcts: [73]
topics: ["3d-printing", "kalico", "klipper", "mainsail", "stepper-motor", "tmc5160", "voron"]
stars: 11
forks: 0
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-12-03T14:41:04Z"
lastCommitAt: "2026-12-05T12:31:35Z"
lastReleaseAt: "2026-12-05T07:04:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 33
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/e967e25171f132d8ebc15244f9ae358be0a10d2d5ad44aad882a5d4458828c5c/tetsu97/klipper-phase-correction"
---

and cancels it through the step timing. Nothing is flashed.</b>

> **Note**
>
> **Public test release.** Developed and measured on a Voron Trident 300 and a Voron 2.4 350 (CoreXY, TMC5160, Kalico).
> Mainline Klipper is tested offline only. All results are accelerometer measurements;
> there is no print comparison yet. [Test reports](#help-test-it) are very welcome,
> including "it did not help".

Stepper motors do not follow the commanded microstep angle perfectly: the rotor runs a
little ahead or behind, periodically, with every electrical cycle. That ripple shakes the
toolhead and is one cause of fine vertical banding (VFA) on walls. Prusa cancels it with
phase stepping. This plugin applies the same kind of correction on Klipper printers with
Trinamic drivers and an accelerometer, through step timing instead of coil currents.

## Results

Voron Trident, CoreXY, TMC5160 at 64 microsteps, ADXL345. Correction ON vs OFF,
20–280 mm/s motor speed:
