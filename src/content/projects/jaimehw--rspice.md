---
repo: "JaimeHW/RSpice"
name: "RSpice"
description: "An analog, mixed-signal and RF circuit simulator written in Rust, with a Verilog-A/AMS compiler. Runs SPICE netlists on the desktop, from the command line, and in the browser."
readmeQualityOk: true
url: "https://github.com/JaimeHW/RSpice"
homepage: "https://rspice.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["electrical-engineering", "electronics", "rust", "simulator", "eda", "verilog-a", "hdl", "verilog", "verilog-ams", "circuit-simulation"]
stars: 44
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-16T23:25:33Z"
lastCommitAt: "2026-12-15T15:05:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 53
maintainers: ["JaimeHW"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1136014493/ec7bcea0-4c36-4ef7-8cad-61cf2cad9bbb"
fundingLinks: ["GITHUB:https://github.com/JaimeHW"]
discussionCount: 0
---

# RSpice

**An analog and mixed-signal circuit simulator, written in Rust.**

Run SPICE netlists from a command line, a desktop application, or the browser:
operating points and transient waveforms through harmonic balance and phase
noise.

[Quick start](#quick-start) · [Analyses](#analyses) · [Devices](#devices) ·
[Dialect](#netlist-dialect) · [Interfaces](#interfaces) ·
[Validation](#validation) · [Repository](#repository)

---

## Overview

RSpice simulates standard SPICE netlists. It covers DC operating point,
transient, small-signal AC, noise, distortion and sensitivity analyses, plus
the RF steady-state family: harmonic balance, periodic and quasi-periodic
steady state, and phase noise. Its device library spans the classic SPICE
elements, native BSIM3, BSIM4, BSIM-SOI and VBIC compact models, and 60
more models generated from their Verilog-A sources. Mixed-signal decks are
first-class: RSpice implements both halves of Verilog-AMS, so digital and
real-number modules simulate alongside the analog solve, with connect modules
inserted automatically where a deck node joins analog and discrete ports.
