---
repo: "sergeyfarin/ressim"
name: "ressim"
description: "Black-Oil Simulator with Analytical Comparison. Runs entirely in browser, powered by Rust compiled to WASM."
readmeQualityOk: true
url: "https://github.com/sergeyfarin/ressim"
homepage: "https://ressim.farin.nl/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [55, 28]
topics: ["black-oil", "fully-implicit", "petroleum-engineering", "reservoir-engineering", "simulator", "waterflood", "buckley-leverett", "darcy-flow", "numerical-methods", "reservoir-simulation"]
stars: 6
forks: 1
openIssues: 86
closedIssues: 97
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-10-25T14:59:12Z"
lastCommitAt: "2026-12-27T18:24:56Z"
lastReleaseAt: "2026-08-02T10:00:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 78
maintainers: ["claude", "sergeyfarin"]
openGraphImageUrl: "https://opengraph.githubassets.com/933a1e685932341b523b55c990382ad27773baa4aa29734642510776411dea52/sergeyfarin/ressim"
discussionCount: 1
---

# ResSim

A reservoir simulator that runs entirely in the browser and draws every result against the
classical solution it is supposed to reproduce. Three-phase black-oil flow on a 3D Cartesian
grid — implicit-pressure (IMPES) or fully implicit — with Peaceman wells, gravity, capillarity
and correlation or tabular PVT, plotted live against Buckley–Leverett, Craig, Dykstra–Parsons,
Stiles, Dietz, Fetkovich, Arps, Havlena–Odeh and line-source well-test solutions, plus
precomputed OPM Flow runs where no closed form exists. Nineteen scenarios ship as
self-contained studies with sensitivity dimensions, scenario-appropriate charts and (where the
case is spatial) a 3D view and saturation profile. Each states what its reference assumes and
where the simulation is expected to leave it. Nothing is uploaded: the solver is WebAssembly running on the page, fonts are bundled
with the app, and there are no analytics or cookies. The selected theme is stored locally in the
browser.

[Live app](https://ressim.farin.nl/) — No installation required. Hosted at the domain root on
GitHub Pages. See [deployment and rollback](https://github.com/sergeyfarin/ressim/blob/HEAD/docs/DEPLOYMENT.md).
