---
repo: "ranaumarnadeem/autoMBIST"
name: "autoMBIST"
description: "Open-source MBIST, BIRA and BISR generator for OpenRAM memories, taken through RTL-to-GDS on sky130 with LibreLane"
readmeQualityOk: true
url: "https://github.com/ranaumarnadeem/autoMBIST"
homepage: "https://ranaumarnadeem.github.io/autoMBIST/"
language: "Python"
languages: ["Python"]
languagePcts: [66]
topics: ["eda", "fault-injection", "march-c", "mbist", "bira", "bisr", "open-source-eda", "jtag", "openram", "sky130"]
stars: 9
forks: 1
openIssues: 1
closedIssues: 37
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-04-23T06:34:51Z"
lastCommitAt: "2026-12-13T19:23:19Z"
lastReleaseAt: "2026-10-28T13:27:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 70
maintainers: ["ranaumarnadeem"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1218718070/731844a4-1de4-4b91-b0e6-66b6b287aacc"
---

# autoMBIST

autoMBIST generates memory built-in self-test (MBIST) and repair RTL for SRAM
macros. From a YAML description of a memory it writes a SystemVerilog wrapper
with a march-algorithm controller, optional row and column repair
(tester-driven or on-chip self-repair), and optionally a JTAG/IJTAG
test-access network. It simulates the result with cocotb and Icarus Verilog,
and drives LibreLane to harden designs built from OpenRAM sky130 macros.

A second subsystem grades march algorithms against 43 functional fault
primitives on Verilator, without any memory macro.

- Documentation: https://ranaumarnadeem.github.io/autoMBIST/
- ORConf 2026 talk: [AutoMBIST: An Open-Source MBIST, BIRA, and BISR Generator for OpenRAM Memories](https://www.youtube.com/watch?v=QJLI4zm1mHA)
- License: Apache-2.0
