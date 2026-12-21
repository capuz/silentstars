---
repo: "tactcomplabs/verilator-sst"
name: "verilator-sst"
description: "SST Simulation Verilator Encapsulation Infrastructure"
readmeQualityOk: true
url: "https://github.com/tactcomplabs/verilator-sst"
language: "Verilog"
languages: ["Verilog"]
languagePcts: [35]
topics: ["rtl", "simulation", "sst", "verilog"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 14
watchers: 5
contributors: 9
recentReleases: 0
createdAt: "2024-02-06T03:46:09Z"
lastCommitAt: "2026-12-21T14:39:17Z"
lastReleaseAt: "2026-07-06T13:15:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 54
maintainers: ["tdysart", "jleidel"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6fa79e07dcd822be64735264ddb9027028f2be891b0a2cf503ca7faab9faf3d/tactcomplabs/verilator-sst"
---

# VERILATOR-SST

**Verilator-SST** generates SST subcomponents from (System)Verilog. It runs **Verilator** on your design to produce a C++ RTL simulator, and wraps that simulator in an SST subcomponent that exposes the design's top-level ports to the rest of an SST simulation.

## Two independent choices

There are two separate decisions to make, and they are easy to confuse because both can be called "direct":

| | Choice | Options | Decided | Matters to you? |
|---|---|---|---|---|
| **1** | How the SST side talks to the model (the *SST interface*) | **Links** or **Direct** | at build time, once per generated model | **Yes.** It changes the generated subcomponent and how you wire it. |
| **2** | How the subcomponent reads/writes the Verilated model's ports (the *port access* method) | **Direct** variable access or **VPI** | at run time, the `useVPI` parameter | **Rarely.** The default is fine. |

Any SST interface works with either port access method; all four combinations are exercised by the tests (`inout` ports are the one exception, see [Port access](#port-access-direct-vs-vpi)).
