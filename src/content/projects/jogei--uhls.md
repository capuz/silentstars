---
repo: "JoGei/uhls"
name: "uhls"
description: "µhLS - micro high-level synthesis tool"
readmeQualityOk: true
url: "https://github.com/JoGei/uhls"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["asic", "high-level-synthesis", "openroad", "rtl", "verilator", "yosys"]
stars: 6
forks: 3
openIssues: 2
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-04-03T10:52:30Z"
lastCommitAt: "2026-10-05T18:15:58Z"
lastReleaseAt: "2026-12-29T14:36:08Z"
status: "at_risk"
tags: ["solo_builder", "hidden_gem"]
healthScore: 61
undervaluedScore: 38
maintainers: ["JoGei"]
openGraphImageUrl: "https://opengraph.githubassets.com/987f4230c2279a73e8bec1f13d2a61c57d7ad90e16d4dfad5af1ffcd10d80c16/JoGei/uhls"
---

# µhLS - the micro high-level synthesis tool

## tldr

> µhLS is a compact, hackable HLS toolchain that lowers C through explicit IRs to software drivers, RTL, and ASIC flows.
> µhLS stays intentionally small, explicit, and easy to modify for simplicity.
> µhLS uses a typed, block-based Three-Address-Code IR, µIR, with explicit control-flow edges and no implicit fallthrough and scalar SSA form for easy middle-end analyses and optimizations. Memory accesses are explicit through load/store operations.

**Try it:** Explore µhLS in the [interactive browser labs](https://jogei.github.io/uhls/)—powered by JupyterLite and Pyodide/WebAssembly, with no local setup required.

## µhLS flow diagram

```mermaid
flowchart LR
    C["C"]
    PARSE["parse"]
    OPT["opt"]
    SEQ["seq"]
    GOPT["gopt"]
    ALLOC["alloc"]
    ALLOC --> SCHED
    SCHED["sched"]
    SCHED --> BIND
    BIND["bind"]
    BIND --> FSM
    FSM["fsm"]
    FSM --> GLUE
    GLUE["glue"]
    GLUE --> DRV
    GLUE --> RTL
    DRV["drv"]
    RTL["rtl"]
    RTL --> ASIC
    ASIC["asic"]

    C --> PARSE
    PARSE --> OPT
    OPT --> SEQ
    SEQ --> GOPT
    GOPT --> ALLOC
```
