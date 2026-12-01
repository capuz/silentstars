---
repo: "JaimeHW/RSpice"
name: "RSpice"
description: "Cross-Platform Analog and Mixed-Signal Electronic Circuit Simulator that runs on on the desktop and in the browser"
readmeQualityOk: true
url: "https://github.com/JaimeHW/RSpice"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["circuit", "circuits", "electrical-engineering", "electronics", "hardware", "rust", "simulation", "simulator", "engineering", "eda"]
stars: 37
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-16T23:25:33Z"
lastCommitAt: "2026-12-01T09:07:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 50
maintainers: ["JaimeHW"]
openGraphImageUrl: "https://opengraph.githubassets.com/87b791ace80b361f305f4b07d7b38287279d219b5d5b5825672bffe2c26caf2d/JaimeHW/RSpice"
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
elements, native BSIM3, BSIM4, BSIM-SOI, VBIC and EKV compact models, and 60
more models generated from their Verilog-A sources. Mixed-signal decks are
first-class: RSpice implements both halves of Verilog-AMS, so digital and
real-number modules simulate alongside the analog solve, with connect modules
inserted automatically where a deck node joins analog and discrete ports.
