---
repo: "aconstlink/motor"
name: "motor"
description: "Software Framework for Audio/Visual/Interactive Real-Time Applications"
readmeQualityOk: true
url: "https://github.com/aconstlink/motor"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["2d", "3d", "interactive", "real-time", "audio-visual", "directx-11", "opengl", "opengl-es", "cmake", "game-engine"]
stars: 6
forks: 0
openIssues: 72
closedIssues: 122
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2023-11-06T12:49:45Z"
lastCommitAt: "2026-12-26T23:43:46Z"
lastReleaseAt: "2026-11-26T10:53:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 92
undervaluedScore: 77
maintainers: ["aconstlink"]
openGraphImageUrl: "https://opengraph.githubassets.com/e22e1e5a8d303ad916fd22e3cc66951be6c03782bf2fd241604c23131f587ec3/aconstlink/motor"
---

# motor

motor is my personal C++20 real-time framework for graphics, tooling, runtime systems, and interactive applications.

I build motor for my own demos and game projects, and to explore how the systems behind them fit together. 

## History

The motor repository started in 2023. Parts of its code originate from earlier
engines that I have been developing since 2011 and have continued to rework into motor.

## Project Structure

motor is split into libraries:

- `application`, `platform` - application callbacks, windows, and platform integration
- `graphics`, `gfx` - rendering backends, resources, cameras, lights, and rendering helpers
- `scene` - scene graph, components, visitors, and animation
- `msl`, `wire` - motor shading language, shader translation, and typed data-flow connections
- `math`, `geometry`, `noise`, `collide` - mathematics, geometry, and intersection tests
- `concurrent`, `io`, `format` - tasks, file/database access, and asset import
- `audio`, `controls` - audio and input
- `core`, `memory`, `log`, `profiling`, `tool`, `property` - utilities, diagnostics, and tooling
