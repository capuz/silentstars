---
repo: "mariusmm/RISC-V-TLM"
name: "RISC-V-TLM"
description: "RISC-V SystemC-TLM simulator"
readmeQualityOk: true
url: "https://github.com/mariusmm/RISC-V-TLM"
language: "C"
languages: ["C", "C++"]
languagePcts: [67, 22]
topics: ["tlm2", "systemc", "riscv", "risc-v"]
stars: 362
forks: 83
openIssues: 3
closedIssues: 42
watchers: 18
contributors: 5
recentReleases: 0
createdAt: "2018-09-10T16:41:14Z"
lastCommitAt: "2026-12-16T16:41:36Z"
lastReleaseAt: "2018-11-07T16:34:30Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 98
undervaluedScore: 38
maintainers: ["mariusmm"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb5a251b9c03dc1a9a79863b505e0c275355227d484e57acaa0a284caf076bfa/mariusmm/RISC-V-TLM"
discussionCount: 3
---

# Another RISC-V ISA simulator.

**This code is suitable to hard refactor at any time**

This is another RISC-V ISA simulator, this is coded in SystemC + TLM-2.
It supports RV32IMAC and RV64IMAC Instruction set (with Zicsr, Zifencei and Zicntr), and optionally the F and D
floating-point extensions (`-F f` or `-F fd`: RV32GC/RV64GC), in two profiles:
* `embedded` (default): M-mode only, for bare-metal programs and RTOSes such as FreeRTOS;
* `linux`: M/S/U modes, Sv32/Sv39 virtual memory, CLINT, PLIC and an NS16550A UART. OpenSBI and Linux boot on it, up to
  a Buildroot (busybox) login prompt. See [Linux](#linux).

Zephyr runs on both profiles: see [Zephyr](#zephyr).

Every pull request runs the RISC-V architectural certification tests (ACT4), checked against the Sail reference model,
for both profiles, RV32 and RV64. All pass except two per configuration, which are explained in
[doc/SPEC_COMPLIANCE.md](https://github.com/mariusmm/RISC-V-TLM/blob/HEAD/doc/SPEC_COMPLIANCE.md). See [doc/passed_tests.md](https://github.com/mariusmm/RISC-V-TLM/blob/HEAD/doc/passed_tests.md) for the results of
every suite.

---
Table of Contents
=================
