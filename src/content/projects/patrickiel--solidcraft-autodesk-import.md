---
repo: "patrickiel/solidcraft-autodesk-import"
name: "solidcraft-autodesk-import"
description: "A SolidCraft plugin that opens Autodesk Inventor parts and assemblies with their editable feature history, verified against the solid each file stores."
readmeQualityOk: true
url: "https://github.com/patrickiel/solidcraft-autodesk-import"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [76, 23]
topics: ["autodesk-inventor", "cad", "file-format", "ipt", "reverse-engineering", "rust", "solidcraft", "step", "webassembly", "fusion"]
stars: 50
forks: 7
openIssues: 5
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-28T15:59:17Z"
lastCommitAt: "2026-12-22T20:20:20Z"
lastReleaseAt: "2026-12-10T12:18:51Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 87
undervaluedScore: 37
maintainers: ["patrickiel"]
openGraphImageUrl: "https://opengraph.githubassets.com/8968c2ec9c1472df0ba938fb9080ce1f4330c4fc4345ee81297043ad36492e9d/patrickiel/solidcraft-autodesk-import"
fundingLinks: ["KO_FI:https://ko-fi.com/patrickiel"]
---

Open Autodesk <b><a href="#fusion">Fusion</a></b> and <b><a href="#inventor">Inventor</a></b> files in <a href="https://github.com/tangency-labs/solidcraft">SolidCraft</a>.

Never a wrong model: every file stores its finished solid, and the plugin checks what it builds
against it. Anything it cannot carry over is listed in the import report.

## Install

1. Download `autodesk-import.zip` from the [latest release](https://github.com/patrickiel/solidcraft-autodesk-import/releases/latest).
2. SolidCraft: **Preferences › Plugins › Install plugin…**, choose the zip, allow reading the
   folder of the file you open.
3. **File › Open** the file.

More in the [user guide](https://github.com/patrickiel/solidcraft-autodesk-import/blob/HEAD/docs/GUIDE.md).

## Fusion

Designs open as their exact solids, every component and body in its place. A component
made only of sketches and plain extrudes opens with that history, editable, when it
rebuilds the stored solids exactly; the rest of the timeline is not imported yet.

Measured on 691 real designs ([all runs](https://github.com/patrickiel/solidcraft-autodesk-import/blob/HEAD/docs/RESULTS.md#fusion-designs-f3d-f3z)).
