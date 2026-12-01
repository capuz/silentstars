---
repo: "mottobug/BamCam"
name: "BamCam"
description: "Multiplatform CAD/CAM application (Avalonia/.NET), compatible with CamBam .cb files"
readmeQualityOk: true
url: "https://github.com/mottobug/BamCam"
homepage: "https://mottobug.github.io/BamCam/"
language: "C#"
languages: ["C#"]
languagePcts: [95]
topics: ["avalonia", "cad", "cad-cam", "cam", "cnc", "cnc-milling", "cross-platform", "dotnet", "gcode", "lathe"]
stars: 10
forks: 1
openIssues: 1
closedIssues: 38
watchers: 3
contributors: 3
recentReleases: 10
createdAt: "2026-10-21T17:17:26Z"
lastCommitAt: "2026-12-01T21:45:06Z"
lastReleaseAt: "2026-11-14T16:24:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["mottobug", "GeoffreyGRoy"]
openGraphImageUrl: "https://opengraph.githubassets.com/87121265df46b7573698eb2ed55d749714c67e863e73c1951953f4911fd81cf2/mottobug/BamCam"
discussionCount: 1
---

# BamCam

Cross-platform 2.5D CAD/CAM application (Windows, Linux, macOS) whose workflow and feature set follow
CamBam. Built with **Avalonia 11** on **.NET 10**.

BamCam reads and writes CamBam-compatible drawings (`.cb`) and post processors (`.cbpp`), imports DXF,
SVG, STL and G-code, and produces G-code through a template engine that understands the `{$macro}` language of
`.cbpp` files. Operations only BamCam has (such as Plasma or V-Engrave) are not shown by CamBam, and saving the
drawing there loses them.

BamCam needs a system supported by .NET 10; on Windows that is Windows 10 version 1607 or later or Windows 11,
64 bit (not Windows 7 or 8).

        (<code>examples_to_test/Shaft (turning).cb</code>)</td>
        hole tapped with G84 (<code>examples_to_test/Thread milling.cb</code>)</td>
        (<code>examples_to_test/Trochoidal pocket.cb</code>)</td>
        green = fully constrained (<code>examples/Sketch (mounting plate).cb</code>)</td>
