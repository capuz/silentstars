---
repo: "PabloSoage/sh705x-emu"
name: "sh705x-emu"
description: "Emulator for Renesas SH705x (SH-2E) engine ECUs: runs Denso firmware unmodified on a simulated engine, with a live calibration-map viewer, on Windows and Android"
readmeQualityOk: true
url: "https://github.com/PabloSoage/sh705x-emu"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["automotive", "can-bus", "denso", "ecu", "egui", "elm327", "embedded", "emulator", "engine-simulation", "firmware-analysis"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-09T15:05:31Z"
lastCommitAt: "2026-12-21T19:50:21Z"
lastReleaseAt: "2026-12-21T14:49:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 60
maintainers: ["PabloSoage", "albertoec"]
openGraphImageUrl: "https://opengraph.githubassets.com/b9c46f2503394e1afd1ad3279bf9d9f3ebd242a5e2704d6991b067ed6bbf9727/PabloSoage/sh705x-emu"
---

# sh705x-emu

An emulator for engine control units built on the Renesas SH705x microcontrollers
(SH-2E core). It runs the ECU's own firmware, unmodified, against modelled on-chip
peripherals and a simulated engine, so the ECU can be studied without the car.

The first target is a Denso ECU with an SH7059 (Opel Astra J, A17DTJ engine).

*The Astra's own flash idling at 750 rpm on the simulated engine: the firmware asks for
12.0 N·m and 7.02 mm³ per stroke, holds the EGR at 33 % for 5.2 g/s of fresh air and the
SCV at its setpoint (right), and answers OBD requests from the ELM327 console (bottom),
with no fault pending (`03` and `07` empty). Left, the CPU; centre, the code it is
running.*
