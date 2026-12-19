---
repo: "trufae/vtk"
name: "vtk"
description: "Vorland Toolkit"
readmeQualityOk: true
url: "https://github.com/trufae/vtk"
language: "V"
languages: ["V"]
languagePcts: [97]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-11-20T17:10:21Z"
lastCommitAt: "2026-12-19T09:35:27Z"
lastReleaseAt: "2026-12-12T12:12:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 51
maintainers: ["radare", "trufae"]
openGraphImageUrl: "https://opengraph.githubassets.com/daf075bc3266911a106c2df04c0c8bbcc31c63e3f1c1a321e3089a16c0b2d8ca/trufae/vtk"
---

# VTK — Vorland TermKit

**Retro desktop apps, right in your terminal.**

Build windowed terminal apps in V with Borland-style widgets, mouse and keyboard
input, and a built-in desktop. Open an editor, chart spreadsheet data, or run
a shell alongside your own tools.

## Install

We recommend [building V from Git](https://github.com/vlang/v#installing-v-from-source).
With `v` on your PATH and a C toolchain installed, add VTK to your project.

```sh
v install https://github.com/trufae/vtk
```

Use `import vtk` and follow the [first-app guide](https://github.com/trufae/vtk/blob/HEAD/doc/getting-started.md#your-first-app).

Run `make lib` to build the shared library, `make test-lib` to test it and
`make install-lib PREFIX="$HOME/.local"` to install just the [C API](https://github.com/trufae/vtk/blob/HEAD/doc/c-api.md).
The build uses VIT from `vit/`, `../vit/` or the V module path. If missing, Make
clones it into `build/deps/vit`. Set `VIT_DIR=/path/to/vit` for an offline build.
The resulting library needs no separate VIT installation.

## Run the desktop

```sh
git clone https://github.com/trufae/vit
git clone https://github.com/trufae/vtk
cd vtk
v run app/desktop.v
```
