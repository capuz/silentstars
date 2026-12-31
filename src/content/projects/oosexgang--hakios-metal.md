---
repo: "oosexgang/hakios-metal"
name: "hakios-metal"
description: "Moved into the kernel: github.com/oosexgang/hakios-xnu-kernel, hakios-metal/. The Metal driver of hakios, in C++."
readmeQualityOk: true
url: "https://github.com/oosexgang/hakios-metal"
language: "C++"
languages: ["C++", "C"]
languagePcts: [53, 22]
stars: 41
forks: 17
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-10-28T01:06:52Z"
lastCommitAt: "2026-12-31T11:24:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 37
maintainers: ["vcvkk", "shimoku74"]
openGraphImageUrl: "https://opengraph.githubassets.com/024815b8238d477b10f5b706090654ff96695416a83c4f1aee9946923fa69871/oosexgang/hakios-metal"
---

# HackiOS Metal

The GPU driver of [HackiOS XNU](https://github.com/oosexgang/hakios-xnu-kernel), which has this repository as its `gpu/`
directory, a submodule. `make test` runs in a checkout of this repository alone. What is built for a phone (`build.sh`,
`tools/mk-mesa.sh`) and Mesa for this machine (`tools/mk-mesa-host.sh`) want the kernel's tree around it: check that out and
run `git submodule update --init`.

Metal for Darwin on a phone. It takes Metal's commands, Apple's compiled shaders and the textures, and hands them to an executor that does the work:

On the Adreno the engine writes PM4 command streams itself and submits them through the kernel (`iokit_transport.cpp`, `gpu.cpp`), with no Vulkan or OpenGL driver in between.

```
CoreAnimation, UIKit, an application
  metal/plugin/    the MTLDevice Metal loads and its objects
  core/            command buffers, passes, textures; the C interface between the two
  compiler/        Apple's AIR to Mesa's NIR, and the shader cache
  adreno/          NIR to ir3, a pass as PM4 packets, the kernel's GPU driver
  cpu/             NIR to programs for the phone's cores
```
