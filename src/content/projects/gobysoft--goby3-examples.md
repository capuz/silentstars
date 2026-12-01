---
repo: "GobySoft/goby3-examples"
name: "goby3-examples"
description: "Examples for the Goby3 middleware"
readmeQualityOk: true
url: "https://github.com/GobySoft/goby3-examples"
language: "C++"
languages: ["C++"]
languagePcts: [69]
stars: 6
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2016-11-20T20:25:03Z"
lastCommitAt: "2026-12-01T21:49:17Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 88
undervaluedScore: 59
maintainers: ["tsaubergine", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/87564e57bf94019e049c6afc02277dcf1adb24b63315efb669dc6b2ec6c3fdfe/GobySoft/goby3-examples"
---

# goby3-examples
Examples for the Goby3 middleware (https://github.com/GobySoft/goby3)

## Compilation

Run `./build.sh` to compile the examples. You will need Goby3 installed or built from source (in the latter case, set the environmental variable GOBY3_EXAMPLES_CMAKE_FLAGS=-DGOBY_DIR=/path/to/goby3/build).
Once compiled, include the build directory to your system PATH.

```bash
export PATH=$PATH:/path/to/goby3-examples/build/bin
```

### Interface files, figures and checks

With `-Dexport_goby_interfaces=ON`, the build runs `goby_clang_tool` on each example to write its publish/subscribe interface file (`build/share/interfaces`), then draws each `launch/**/*_deployment.yml` with `goby interface visualize` into `build/share/interfaces/figures/<example>_interfaces.pdf`. Add `-Dbuild_interface_figures_d2=ON` to also write each as a [D2](https://d2lang.com) diagram (`.d2`), rendered to `.svg` when `d2` is installed.
