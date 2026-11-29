---
repo: "MohammadRaziei/novasvg"
name: "novasvg"
description: "NovaSVG is a header-only SVG library with Python bindings"
readmeQualityOk: true
url: "https://github.com/MohammadRaziei/novasvg"
homepage: "https://mohammadraziei.github.io/novasvg/"
language: "C++"
languages: ["C++"]
languagePcts: [72]
stars: 13
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-04-04T00:50:26Z"
lastCommitAt: "2026-11-29T12:25:41Z"
lastReleaseAt: "2026-10-14T16:03:41Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 68
undervaluedScore: 51
maintainers: ["MohammadRaziei"]
openGraphImageUrl: "https://opengraph.githubassets.com/174dacfa89057678875c7609ed13b13650737482290e322fcb1e1478671d3c31/MohammadRaziei/novasvg"
---

onerror="this.onerror=null; this.src='data/nova.svg';" alt="NovaSVG logo">

# NovaSVG

**A C++17 SVG renderer: parse, query, restyle and rasterize SVG, built on [libstb](https://github.com/mohammadraziei/libstb).**

[Documentation](https://mohammadraziei.github.io/novasvg) ·
[Benchmarks](https://mohammadraziei.github.io/novasvg/benchmarks) ·
[Python](https://pypi.org/project/novasvg/) ·
[Issues](https://github.com/MohammadRaziei/novasvg/issues)

---

## Why NovaSVG

- **One dependency.** Images, zlib and fonts come from [libstb](https://github.com/mohammadraziei/libstb), a shared library that CMake gets for you (the libstb wheel, or a git checkout; see below). No system libraries, no fontconfig.
- **Renders what real diagrams contain.** Gradients, patterns, clip paths, masks, markers, a full SVG filter pipeline, CSS styling, embedded fonts, and `<foreignObject>` text, which is what Mermaid uses for every label.
- **Close to a browser.** Compared against Chromium on a 60-sample corpus, including 49 Mermaid diagrams. See [how it stacks up](#how-it-compares).
