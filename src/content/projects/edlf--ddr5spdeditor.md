---
repo: "edlf/DDR5SPDEditor"
name: "DDR5SPDEditor"
description: "DDR5 SPD Editor in QT"
readmeQualityOk: true
url: "https://github.com/edlf/DDR5SPDEditor"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 39
forks: 7
openIssues: 2
closedIssues: 6
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-12-27T16:48:14Z"
lastCommitAt: "2026-11-30T19:28:02Z"
lastReleaseAt: "2026-01-09T22:02:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 35
maintainers: ["edlf"]
openGraphImageUrl: "https://opengraph.githubassets.com/9354914d475ee37a43ad631f82ee52b6c3b970bd49f790604ce6fd8bbd54582c/edlf/DDR5SPDEditor"
---

# DDR5SPDEditor
DDR5 SPD + XMP 3.0 + EXPO Editor in QT

Only for regular, non buffered/non ECC DDR5 UDIMMS/SODIMMS.

# Screenshots

# Usage
1. Dump the SPD using [SPD-Reader-Writer](https://github.com/1a2m3/SPD-Reader-Writer).
2. Open SPD dump and change settings to whatever you want.
3. Save your modified SPD.
4. Write the modified SPD using SPD-Reader-Writer if it reports a valid checksum (AT YOUR OWN RISK).

# Building
Needs CMake 3.16+, a C++20 compiler and Qt 6 (Core and Widgets). The unit tests also need GoogleTest (e.g. `libgtest-dev` on Debian/Ubuntu); without it they're skipped.

```
cmake -B build
cmake --build build
ctest --test-dir build
```

The editor is built as `build/DDR5SPDEditor`.

## Layout
- `spd/` DDR5 SPD library: the SPD byte layout (`ddr5spd_structs.h`), the `DDR5SPD`, XMP 3.0 and EXPO classes that read and edit it, and timing, CRC and voltage conversions. No GUI code; only needs QtCore.
- `gui/` The Qt Widgets editor.
- `tests/` Unit tests for the library.

# Features
XMP 3.0
- Disable/Enable XMP header
- Wipe individual profiles/complete XMP block
- Import/Export XMP 3.0 profiles
