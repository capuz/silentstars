---
repo: "twosigma/frost"
name: "frost"
description: "FROST (FPGA RISC-V Open-sourced in SystemVerilog by TwoSigma)"
readmeQualityOk: true
url: "https://github.com/twosigma/frost"
language: "Python"
languages: ["Python", "SystemVerilog"]
languagePcts: [49, 31]
stars: 21
forks: 9
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2026-01-06T23:44:32Z"
lastCommitAt: "2026-12-28T13:35:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 65
maintainers: ["adambagley"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f6f53b3fba8003602dc2d0fa8c7114af57971401242d52d62e92f0af399f441/twosigma/frost"
---

# FROST

**F**PGA **R**ISC-V **O**pen-sourced in **S**ystemVerilog by **T**woSigma

FROST is a two-wide, out-of-order RISC-V processor for FPGAs, written in
SystemVerilog. It reaches **7.09 [CoreMark®/MHz](#coremark)** on bare metal
with DDR and the MMU off, using tuned flags and a CoreMark branch profile. Its
best score on Debian Linux is 6.42.

It implements RV64GCB with machine, supervisor, and user modes and Sv39 virtual
memory. The X3 configuration adds V with VLEN 256. The VCU118 defaults to
scalar. Its optional `--vector` build accepts `--vlen` 128, 256, or 512 and
defaults to 256. The AMD Alveo X3522PV configuration boots Debian 13 with
Debian's unmodified riscv64 kernel, mounting its root filesystem over NFS
through its own 10 Gigabit Ethernet NIC.

The diagram shows the X3 configuration; click it for the full-size version.
