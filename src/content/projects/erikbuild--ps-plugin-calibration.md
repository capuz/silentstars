---
repo: "erikbuild/ps-plugin-calibration"
name: "ps-plugin-calibration"
description: "Calibration Plugin for PrusaSlicer 3: PA Pattern, Flow Ratio, Retraction."
readmeQualityOk: true
url: "https://github.com/erikbuild/ps-plugin-calibration"
language: "Lua"
languages: ["Lua"]
languagePcts: [98]
stars: 11
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-09-01T19:24:44Z"
lastCommitAt: "2026-12-18T15:03:56Z"
lastReleaseAt: "2026-12-18T15:04:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 23
maintainers: ["erikbuild", "jtmackoy"]
openGraphImageUrl: "https://opengraph.githubassets.com/02dda0890a0075897de53e6fed7673bc2558c8c0b5678d594bcbaeb83e2b1fbc/erikbuild/ps-plugin-calibration"
---

# Calibration Plugin for PrusaSlicer 3

Printer calibration tools for the Lua plugin system introduced in PrusaSlicer 3.0.

## Plugins

The `build.erik.calibration` bundle contains:

- **PA Pattern** — the Ellis pressure-advance calibration pattern:
  V-chevrons printed at stepped PA values with printed value labels.
  Pick the chevron with the crispest corner; its label is your PA value —
  enter it under *Filament → Extrusion & Calibration → Pressure advance*.
  Supports Marlin, Marlin 2,
  Prusa Buddy, Klipper, RepRapFirmware, and Repetier dialects, detected
  automatically from the printer profile with a manual override.
- **Flow Ratio** — OrcaSlicer's YOLO flow calibration: a plate of
  Orca-standard coupons, each printed at a stepped flow multiplier and
  labeled with the resulting absolute value. Pick the coupon with the
  smoothest top surface; its label is your new extrusion multiplier —
  enter it under *Filament → Filament → Extrusion multiplier*. Pure
  `G1` output, so it works on every firmware.
- **Retraction** — OrcaSlicer's retraction tower: two slender posts whose
  connecting travel retracts 0.1 mm more per 1 mm of height (0 to 2 mm by
  default).
