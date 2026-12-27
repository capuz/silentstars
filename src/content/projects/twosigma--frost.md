---
repo: "twosigma/frost"
name: "frost"
description: "FROST (FPGA RISC-V Open-sourced in SystemVerilog by TwoSigma)"
readmeQualityOk: true
url: "https://github.com/twosigma/frost"
language: "Python"
languages: ["Python", "SystemVerilog"]
languagePcts: [49, 30]
stars: 20
forks: 8
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2026-01-06T23:44:32Z"
lastCommitAt: "2026-12-27T10:40:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 65
maintainers: ["adambagley"]
openGraphImageUrl: "https://opengraph.githubassets.com/112e71678775c63d12938c4d5fd3eec21620627b3ae7aef8facba68b27ba6797/twosigma/frost"
---

# FROST

**F**PGA **R**ISC-V **O**pen-sourced in **S**ystemVerilog by **T**woSigma

FROST is a two-wide, out-of-order RISC-V processor for FPGAs, written in
SystemVerilog. It reaches **6.91 [CoreMark®/MHz](#coremark)** on bare metal
with on-chip memory, using tuned flags and a CoreMark branch profile. Its best
score on Debian Linux is 5.99.

It implements RV64GCB with machine, supervisor, and user modes and Sv39 virtual
memory. The X3 configuration adds V with VLEN 256. The VCU118 defaults to
scalar. Its optional `--vector` build accepts `--vlen` 128, 256, or 512 and
defaults to 256. The AMD Alveo X3522PV configuration boots Debian 13 with
Debian's unmodified riscv64 kernel, mounting its root filesystem over NFS
through its own 10 Gigabit Ethernet NIC.

The diagram shows the X3 configuration; click it for the full-size version.
