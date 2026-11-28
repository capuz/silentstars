---
repo: "woolsen/cvs-desk"
name: "cvs-desk"
description: "A Windows desktop front end for CVS with a built-in CVS client."
readmeQualityOk: true
url: "https://github.com/woolsen/cvs-desk"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cvs", "cvs-client", "egui", "gui", "rust", "version-control", "windows"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-26T15:41:03Z"
lastCommitAt: "2026-11-28T10:42:00Z"
lastReleaseAt: "2026-11-27T07:03:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["woolsen"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab0b8a578a1aa4c234ec9f0dc7c25a38603e0a4e88f295488ee62d2290a2d0f2/woolsen/cvs-desk"
---

# CVS Desk

CVS Desk is a Windows desktop front end for CVS, written in Rust with egui. It ships with its
own CVS client, so the desktop program does not need an external `cvs.exe`.

## Download

Prebuilt binaries for Windows 10 and 11 are on the
[releases page](https://github.com/woolsen/cvs-desk/releases/latest). Download the
`windows-x64.zip`, extract it anywhere, and run `cvsdesk.exe`. The `cvs.exe` beside it is the
standalone command-line client. The zip also contains `LICENSE` and `third-party-licenses.txt`,
the full license texts for CVS Desk and its dependencies.

The build is not code-signed yet, so Windows SmartScreen may warn about it. Each release
includes `SHA256SUMS.txt` for checking the download.

## Graphics

The window draws through OpenGL. That keeps the program small: on an Intel integrated GPU
the same window needs about 73 MB of private memory this way, against 355 MB when it is
drawn through DX12.

A remote desktop session or a virtual machine may offer no usable OpenGL, and then the
window cannot open. Name another backend before starting the program:

```text
set WGPU_BACKEND=vulkan
cvsdesk.exe
```
