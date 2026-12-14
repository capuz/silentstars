---
repo: "minga-ar/SLOP"
name: "SLOP"
description: "👔 Spec, Logic, Observe, Prove"
readmeQualityOk: true
url: "https://github.com/minga-ar/SLOP"
homepage: "https://slop.from.ar"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [48, 23]
stars: 11
forks: 0
openIssues: 10
closedIssues: 61
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-12-13T13:00:40Z"
lastCommitAt: "2026-12-14T19:54:15Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 51
maintainers: ["fborello-lambda", "Style12341", "MBerguer"]
openGraphImageUrl: "https://opengraph.githubassets.com/91c2d0fdf855fbcc847b267875acb7b35c191a1ad59c1b5f44732c25b34d7aa6/minga-ar/SLOP"
---

We pointed it at open-source firmware: 26 projects audited, 16 fix PRs opened upstream, 3 merged so far.</p>

SLOP turns a safety spec into firmware logic.
It then tests that firmware on real boards, with injected faults.
Every board gets a signed test report.

SLOP tests the whole system, not one board alone.
Sensors, network, controller and actuators run together, and the test checks how they interact.

SLOP is a generic pipeline.
The tank and pump system in `quint/tank_pump/` is only the [demo](#demo-tank-and-pump).
Any system works: one Quint module per node, a system spec and a `slop.toml`.

You can start before a spec exists.
In the chat, an AI agent helps you design the system: the boards, the sensors, the actuators, the nodes and the firmware split.
If the system needs its own boards, the agent designs them first: schematic and PCB in KiCad, and a case if you ask for one.
Then the agent writes the Quint spec and the `slop.toml`.
Then the pipeline runs: check and prove, generate logic, build, flash, LARP, report.
The agent never writes the safety logic.
A deterministic generator writes the logic from the spec, for each board, in C or Rust.
