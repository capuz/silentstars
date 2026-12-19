---
repo: "PatrickMockridge/azoth"
name: "azoth"
description: "Inherently numerically safe chemical-engineering calculations in Python for the ecosystem and Rust for the engine, with a UI layer and an agentic layer on top."
readmeQualityOk: true
url: "https://github.com/PatrickMockridge/azoth"
homepage: "https://patrickmockridge.github.io/azoth/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [52, 37]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 8
createdAt: "2026-09-13T12:47:27Z"
lastCommitAt: "2026-12-19T09:32:07Z"
lastReleaseAt: "2026-12-18T17:55:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 58
maintainers: ["PatrickMockridge"]
openGraphImageUrl: "https://opengraph.githubassets.com/1fde92bbc8e73d0b687e4ac8f8484e7580df8d8e0b5502c48aafa0129311135c/PatrickMockridge/azoth"
---

# azoth

Chemical-engineering calculations — equations of state, flashes, property models, and the
hydraulics and heat transfer around them — **written twice from one declaration, once in
Rust and once in Python**, with an agentic layer on top. The algorithms are ported from
[NeqSim](https://github.com/equinor/neqsim) under Apache-2.0 and credited in
[`NOTICE`](https://github.com/PatrickMockridge/azoth/blob/HEAD/NOTICE).

## Try the editor

**[Open the flowsheet editor →](https://patrickmockridge.github.io/azoth/)** ·
**[Read the user manual →](https://patrickmockridge.github.io/azoth/manual/)**

Nothing to install. The editor and the calculation engine are compiled to WebAssembly and run in
your browser; no case is uploaded and no server is behind the page.

1. The demo flowsheet — two feeds meeting at a mixer, then a pump, heater, separator and live recycle — opens on its own.
2. Press **Solve** to run it. Temperatures, pressures and flows appear on the drawing, and the
   Workbook lists every stream.
3. Click a unit operation or a stream to read its inputs, its results and where the model came
   from. Case → Examples opens other worked cases.
