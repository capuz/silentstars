---
repo: "slajerek/MTEngineSDL"
name: "MTEngineSDL"
description: "MTEngineSDL is a SDL2+ImGui engine for macOS, Linux and MS Windows."
readmeQualityOk: true
url: "https://github.com/slajerek/MTEngineSDL"
language: "C"
languages: ["C", "C++"]
languagePcts: [57, 35]
stars: 13
forks: 12
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2021-12-14T21:35:05Z"
lastCommitAt: "2026-12-25T10:57:55Z"
lastReleaseAt: "2021-12-24T16:48:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 94
undervaluedScore: 77
maintainers: ["slajerek", "c64cryptoboy", "St0fF-NPL-ToM"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba7985d81cb1eb1f531c5fe6fd23fd9b25428e130f295abb2a669fa8569dd506/slajerek/MTEngineSDL"
discussionCount: 1
---

# Hello and welcome to the MTEngineSDL!

This is an application host framework for starting custom apps created using
SDL3, ImGui and OpenGL.

# How to compile

One command per platform. It clones what it needs, builds every dependency
from the vendored sources, and links the engine -- no system SDL, no
package-manager dependency, nothing to install first beyond a compiler and
CMake.

```
./build-macos.sh          # macOS (Xcode toolchain)
./build-linux.sh          # Linux
.\build-windows.ps1       # Windows (PowerShell, VS2019/2022)
```

SDL3 is built from `other/lib/SDL-release-3.4.14-static/`; ImGui, FreeType,
mbedTLS, libuv and the rest come from `other/lib/` or from submodules the
build initialises on demand.

Nothing a build produces is written inside this checkout. Object files,
dependency archives, generated headers and final binaries all live under a
cache root outside it -- `${XDG_CACHE_HOME:-~/.cache}/mtengine` on macOS and
Linux, `%USERPROFILE%\.cache\mtengine` on Windows. Override it with
`MTENGINE_BUILD_ROOT`. `tools/appbuild/mtengine-gc.py` reports on that cache
and prunes it.
