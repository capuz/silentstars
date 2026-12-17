---
repo: "anarthrous-eda/FYPA"
name: "FYPA"
description: "PCB Power-Delivery-Network (PDN) Analyser. Supports Altium, KiCad and Gerber designs"
readmeQualityOk: true
url: "https://github.com/anarthrous-eda/FYPA"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 76
forks: 8
openIssues: 0
closedIssues: 11
watchers: 3
contributors: 7
recentReleases: 2
createdAt: "2026-05-21T15:18:27Z"
lastCommitAt: "2026-12-17T22:56:16Z"
lastReleaseAt: "2026-10-18T11:33:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 40
maintainers: ["anarthrous-eda", "cs42", "canaokar"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba27cfdb254cd9f3327f8ef0e5fd1644f3bba89b4dc36c71cb496998a4a88004/anarthrous-eda/FYPA"
---

# FYPA - FEM Y-parameter Power Analyser

**Free, open-source power-delivery-network (PDN) analysis for PCBs.** FYPA
reads an Altium or KiCad (beta) design directly and shows you where the board
loses voltage (DC) and whether its decoupling meets its target impedance (AC).
A Gerber package works too, for DC.

> **Disclaimer:** FYPA is a design-aid tool. Treat its results as guidance
> and validate against measurement. See [Validation](https://github.com/anarthrous-eda/FYPA/blob/HEAD/docs/validation.md) for
> how the solver compares with closed-form answers.

## What it does

**DC - voltage drop**

- Voltage, voltage drop, current density and power density on every copper
  layer, as a GPU heatmap you can pan, zoom and probe.
- Per-pin voltages checked against each load's minimum voltage, nominal and
  worst case, and per-via currents.
- Regulators (LDO and switching) with their input and output rails solved
  together, plus series parts such as fuses, ferrites and sense resistors.
- What-If scenarios: change copper weight, temperature or via plating and
  compare with the base design.
- A design report (HTML or PDF) with pass / fail rules, usable in CI.
