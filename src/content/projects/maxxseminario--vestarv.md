---
repo: "maxxseminario/VestaRV"
name: "VestaRV"
description: "A Custom RISC-V Core / SoC"
readmeQualityOk: true
url: "https://github.com/maxxseminario/VestaRV"
language: "VHDL"
languages: ["VHDL", "Python"]
languagePcts: [33, 23]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-10-28T19:11:45Z"
lastCommitAt: "2026-12-29T22:29:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 76
maintainers: ["maxxseminario", "Zepherian04"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1085239995/00b0deed-2bfa-4baf-b692-0c120c486c26"
discussionCount: 0
---

# VestaRV

VestaRV is a 32-bit RISC-V core in VHDL-2008 and a chip generator around it. The
core is written from the instruction-set specification and derives from no existing
implementation. The generator reads one configuration file, which sets the harts, the ISA, the
memories and the peripherals, and writes that chip's RTL, C headers, linker scripts, pad ring
and Technical Reference Manual (TRM). The name is that of the Roman goddess of the hearth.

The default chip, Castalia: bus masters at the top, the shared-bus arbiter, the peripherals
below it, and the package boundary in red.

## Status

- **Silicon:** Myshkin, version 1.0.0, a single-core chip in 65 nm (November 2025). It came
  back and was validated in March 2026.
- **Current version:** 2.11.0, the multi-core line. No 2.x chip has been fabricated.
- **Open process:** the core has a sky130 layout, clean in DRC, LVS, setup and hold; its slew,
  capacitance and fanout violations are [still open](https://github.com/maxxseminario/VestaRV/blob/HEAD/kits/sky130/README.md#open).

| Myshkin, fabricated | Castalia, layout |
|---|---|
|  |  |
