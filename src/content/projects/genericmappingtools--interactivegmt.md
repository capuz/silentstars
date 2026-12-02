---
repo: "GenericMappingTools/InteractiveGMT"
name: "InteractiveGMT"
description: "A VTK/Qt/Julia Graphical User Interface to GMT and friends"
readmeQualityOk: true
url: "https://github.com/GenericMappingTools/InteractiveGMT"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 12
recentReleases: 3
createdAt: "2026-07-15T18:58:09Z"
lastCommitAt: "2026-12-01T23:49:37Z"
lastReleaseAt: "2026-11-11T00:49:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 59
maintainers: ["joa-quim"]
openGraphImageUrl: "https://opengraph.githubassets.com/6032cec9fa058a00486a273895ec2958277ec9bde65ade22af3a3d4192b58b86/GenericMappingTools/InteractiveGMT"
---

# InteractiveGMT

Interactive 3-D viewing of [GMT.jl](https://github.com/GenericMappingTools/GMT.jl) data —
grids, point clouds, and `GMTfv` solids / polygon meshes — in a **self-contained Qt6 + VTK**
window. Its own Qt window, VTK render pipeline, interaction gizmo, cube
axes, colour bar, shading, vertical curtains, in-window Julia console and data viewer.

## Install

See more extended instructions at [docs for Windows](https://www.generic-mapping-tools.org/GMTjl_doc/documentation/general/install_julia_win.html) but basically, have a GMT.jl updated version and do (works on Windows11, MacOS and Linux)

```julia
using GMT

iGMTinstall()
```

If you do not have Julia, do this:

1- Install Julia:
 - On Windows download https://julialang-s3.julialang.org/bin/winnt/x64/1.10/julia-1.10.12-win64.exe
   - IMPORTANT: Follow recomendations. It must be added to path. Install under `c:\programs\julia.10`
 - On Mac or Linux install it via [juliaup](https://github.com/julialang/juliaup)

2- Open the Julia console (the three colored dots icon) and type `] add GMT`

3- When it finishes (it takes time), hit backscpace and do
```julia
  - using GMT
  - iGMTinstall()
```
