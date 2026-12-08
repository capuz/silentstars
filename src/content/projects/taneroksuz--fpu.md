---
repo: "taneroksuz/fpu"
name: "fpu"
description: "IEEE 754 single and double precision floating point library in systemverilog and vhdl"
readmeQualityOk: true
url: "https://github.com/taneroksuz/fpu"
language: "VHDL"
languages: ["VHDL", "SystemVerilog"]
languagePcts: [54, 38]
topics: ["fpu", "hardware", "vhdl", "fpga", "asic", "double-precision-floating-point", "floating-point", "fused-multiply-add", "newton-raphson", "riscv"]
stars: 85
forks: 13
openIssues: 0
closedIssues: 3
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2019-07-06T06:43:45Z"
lastCommitAt: "2026-12-08T13:46:46Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 65
undervaluedScore: 28
maintainers: ["taneroksuz"]
openGraphImageUrl: "https://opengraph.githubassets.com/c450708836b1a51f28ba78f31197d70280014246397751d97309885e9f702f79/taneroksuz/fpu"
---

# FPU Single and Double Precision

A floating point unit for single and double precision that conforms to the IEEE 754-2008 standard. It is available as two equivalent implementations in **SystemVerilog** and **VHDL** and is verified against Berkeley TestFloat with Verilator and NVC.

## FEATURES

- **Operations:** fused multiply add (fmadd, fmsub, fnmadd, fnmsub), addition, subtraction, multiplication, division, square root, comparison, minimum and maximum, sign injection, classification, moves and conversions between integer, single and double formats.
- **Rounding:** all five IEEE 754 rounding modes (RNE, RTZ, RDN, RUP, RMM).
- **Exceptions:** all five exception flags (NV, DZ, OF, UF, NX).
- **Subnormal numbers:** handled without extra pipeline stages, because every operand is normalized into a pseudo extended format (see **DESIGN**).
- **NaN:** every generated NaN has the canonical form, `0x7FC00000` for single and `0x7FF8000000000000` for double precision. The testbenches take this into account when they compare results with TestFloat.
- **Pipeline:** all operations except division and square root are pipelined. Division and square root are iterative (see **LATENCY**).
