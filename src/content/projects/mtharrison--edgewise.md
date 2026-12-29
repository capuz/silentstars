---
repo: "mtharrison/edgewise"
name: "edgewise"
description: "Open-source logic analyzer & modern PulseView alternative (Rust): FX2/Saleae/Pico/SLogic + sigrok, 64ch + analog, 130+ stacked decoders, FST/VCD & CLI"
readmeQualityOk: true
url: "https://github.com/mtharrison/edgewise"
homepage: "https://edgewiselogic.dev/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [54, 24]
topics: ["electron", "embedded-systems", "fx2lafw", "hardware-debugging", "logic-analyzer", "protocol-decoder", "rust", "saleae", "sigrok", "fpga"]
stars: 12
forks: 2
openIssues: 18
closedIssues: 73
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-09-24T08:14:57Z"
lastCommitAt: "2026-12-29T15:44:06Z"
lastReleaseAt: "2026-12-22T13:20:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 91
undervaluedScore: 59
maintainers: ["mtharrison", "claude[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1385033472/9b3d0716-933b-4a2c-92b9-1d18d57ecebc"
---

Rust core + Electron/React UI · Native FX2, Saleae Logic 8, Pico, SLogic &amp; sigrok hardware · 64ch + analog · 38 built-in MIT Rust decoders + MIT Custom JS (Desktop &amp; Web), plus sigrok's 130+ if installed · FST/VCD/GHW simulation · Standalone CLI.<br>

## Will this work with my board?

**Test a real capture right now — no install required:** open the read-only [**Edgewise Web Viewer**](https://edgewiselogic.dev/viewer/) and drop in a file exported from your current tool (or explore the preloaded mixed-signal demo):

- **`.sr`** — PulseView, `sigrok-cli`, Edgewise
- **`.csv`** — Saleae Logic 2, DSView, KingstVIS, oscilloscopes (transition-based, uniform digital, and analog voltage exports)
- **`.vcd` / `.fst` / `.ghw`** — Saleae export, Verilator, Icarus Verilog, GHDL, cocotb

> **100% local — nothing leaves your browser.**  
> The Web Viewer runs Edgewise's Rust engine locally via WebAssembly. **Zero uploads, zero servers, zero telemetry** — safe for proprietary hardware, NDA firmware, and offline captures.
