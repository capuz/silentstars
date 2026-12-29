---
repo: "vededitor/ved"
name: "ved"
description: "A translation of Zed from Rust to V"
readmeQualityOk: true
url: "https://github.com/vededitor/ved"
language: "V"
languages: ["V"]
languagePcts: [85]
stars: 8
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-29T00:08:21Z"
lastCommitAt: "2026-12-29T08:06:42Z"
lastReleaseAt: "2026-12-14T23:55:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 40
maintainers: ["medvednikov"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e84ccd50f12f29a52df0ff641c9632eeddaad437af016f0c6099354161ae611/vededitor/ved"
---

# Zed source files in V

See the [repository architecture](https://github.com/vededitor/ved/blob/HEAD/docs/architecture.md) for module locations,
test organization and translation provenance.

## Run the basic desktop editor

The desktop editor targets macOS, Linux X11/XWayland, and Windows. It connects the
translated `textbuffer` engine to native text rendering and local files. Its
window, event loop, input, clipboard and title belong to V UI, and the editor's
Core Text or Pango raster is presented in that window unchanged.
Build with the latest unmodified upstream V. The `v.mod` manifest requires V
itself to be built with `-prod`. Include `-d ownership` when rebuilding V so it
can run the project's ownership checker.

```sh
make
./build/zed-editor .
```

Use `make` from the repository root. The editor entry point is in
`cmd/editor`, so neither `v .` nor `v -prod .` selects it. The build script
also fetches V UI, sets its module path, and enables ownership checking and
custom rendering. To build without Make, run `bash scripts/build_editor.sh`.
