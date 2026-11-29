---
repo: "Gl1tchs/glitch"
name: "glitch"
description: "Yet Another Rendering Engine & Framework"
readmeQualityOk: true
url: "https://github.com/Gl1tchs/glitch"
language: "C++"
languages: ["C++"]
languagePcts: [93]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-05-14T20:41:06Z"
lastCommitAt: "2026-11-29T12:19:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 42
maintainers: ["Gl1tchs"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd8dedd1309da4e855f19cbbbf6d887da03225f35de6d86c46e71e37f2392ba7/Gl1tchs/glitch"
---

# Glitch — Yet Another Rendering Engine & Application Framework

Glitch is a modular, modern C++ rendering engine built primarily on Vulkan, designed for real-time graphics, game development
and interactive simulations.

## Gallery

Rendered in the editor: the Intel Sponza scene with the curtains package (PBR with normal mapping, IBL, PCF shadows, SSAO and bloom).

| | |
|---|---|
|  |  |
|  | |

The editor can open models on startup: `glitch-editor path/to/model.gltf [more.gltf ...]`.

## Building

### Dependencies

You’ll need the following:

- [Vulkan SDK](https://www.lunarg.com/vulkan-sdk)
- C++20 compiler
- `cmake` ≥ 3.20
- `ninja`

### Cloning and Building

Glitch uses CMakeFetch content to retrieve some third party dependencies. So this may take a while.

```bash
git clone https://github.com/Gl1tchs/glitch.git
cd glitch
cmake --preset release
cmake --build --preset build-release
```
