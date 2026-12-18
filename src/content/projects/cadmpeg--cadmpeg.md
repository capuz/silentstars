---
repo: "cadmpeg/cadmpeg"
name: "cadmpeg"
description: "Convert all CAD formats"
readmeQualityOk: true
url: "https://github.com/cadmpeg/cadmpeg"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["brep", "cad", "nurbs"]
stars: 413
forks: 85
openIssues: 36
closedIssues: 256
watchers: 7
contributors: 37
recentReleases: 0
createdAt: "2026-07-10T12:27:25Z"
lastCommitAt: "2026-12-18T05:40:53Z"
lastReleaseAt: "2026-08-15T01:12:37Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 25
maintainers: ["raykholo", "pcurve", "zorbathut"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3aea3331bf0257c19427d72a017d196657f8f791a5ec55aa3d476813e5f442c/cadmpeg/cadmpeg"
---

# cadmpeg

cadmpeg is a standalone command-line tool and Rust library that compiles parametric CAD design history across native formats, and inspects, measures, and exports native CAD files.

Decoders translate native CAD files into neutral CADIR v11. CADIR represents feature trees, sketches, constraints, expressions, configurations, persistent topological references, and stored geometry. Each writer translates the supported subset of that design into its target format. cadmpeg needs no embedded solid-modeling kernel or CAD application. It also exports geometry and product data to formats such as STEP, IGES, Rhino, OpenUSD, and Parasolid.

Native CAD formats are proprietary and sparsely documented. cadmpeg implements standalone decoders and writers in Rust using legally possessed CAD files and public specifications. Vendor SDKs, decompiled binaries, and confidential material are prohibited ([LEGAL.md](https://github.com/cadmpeg/cadmpeg/blob/HEAD/LEGAL.md)).

## Install

Homebrew (macOS):

```sh
brew install cadmpeg/tap/cadmpeg
```

Shell installer (macOS, Linux):
