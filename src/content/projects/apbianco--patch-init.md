---
repo: "apbianco/patch.init"
name: "patch.init"
description: "Electrosmith's patch.Init() projects"
readmeQualityOk: true
url: "https://github.com/apbianco/patch.init"
language: "C++"
languages: ["C++"]
languagePcts: [97]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-12-24T16:07:59Z"
lastCommitAt: "2026-12-04T20:23:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 54
maintainers: ["apbianco"]
openGraphImageUrl: "https://opengraph.githubassets.com/5dd537e47778221fd6411db48dc44ac476eb2340f1bc084be6b0ab517659ab71/apbianco/patch.init"
---

# patch.init
Electrosmith's patch.Init() projects.

Builds against **`libDaisy` v9.0.0** and **`DaisySP`**.

### Building

A root `Makefile` orchestrates building all subprojects:
```bash
make all        # Build all projects
make clean      # Clean all projects
make LOG=0      # Build with USB logging disabled (omits boot delay on
                # standalone Eurorack power)
```

## util/

- `util.h`: `LOG_{INFO,WARN,ERROR,FATAL}` helper functions,
  hardware pin constants (`GATE_IN_1`/`2`, `GATE_OUT_1`/`2`,
  `PUSH_BUTTON`, `TOGGLE_SWITCH`), and hardware analog channel mapping
  constants (`KNOB_1`..`4`, `CV_IN_1`..`4`) mapping Daisy Patch
  SM channels (0-3 for potentiometers, 4-7 for front-panel CV input
  jacks). Logging is enabled by default and can be disabled at build
  time with `make LOG=0` (which omits `LOG_ON` and removes the USB
  terminal boot delay). Log output includes an absolute timestamp in
  milliseconds since boot and a relative delta in milliseconds since
  the previous log operation (`[0000000+0000]`). `f2a` methods help
  convert a float to a string for logging, with `FLOAT_PRECISION` digits.
