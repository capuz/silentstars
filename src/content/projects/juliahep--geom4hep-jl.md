---
repo: "JuliaHEP/Geom4hep.jl"
name: "Geom4hep.jl"
description: "A native Julia geometry modeller for HEP"
readmeQualityOk: true
url: "https://github.com/JuliaHEP/Geom4hep.jl"
homepage: "https://juliahep.github.io/Geom4hep.jl/"
language: "Julia"
languages: ["Julia"]
languagePcts: [99]
stars: 5
forks: 4
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 18
recentReleases: 3
createdAt: "2021-09-16T13:58:53Z"
lastCommitAt: "2026-12-01T11:56:11Z"
lastReleaseAt: "2026-11-30T20:49:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 100
maintainers: ["peremato"]
openGraphImageUrl: "https://opengraph.githubassets.com/fba141a59ff673592d9b79b66a8f6a5ccecdb40ab4bc34df7e935f397743c7d8/JuliaHEP/Geom4hep.jl"
---

# Geom4hep

A native Julia geometry modeller for HEP, in the spirit of the Geant4/VecGeom geometry: basic solids, boolean combinations, hierarchical volumes and materials, with data structures designed to be usable on GPUs.

Current functionality:

- Basic shapes: `Box`, `Tube`, `Trd`, `Trap`, `Cone`, `CutTube`, `Sphere` (also GDML `orb`), `Torus`, `Polycone`, `Polyhedra`
- Boolean shapes: `BooleanUnion`/`BooleanSubtraction`/`BooleanIntersection`, and `MultiUnion` (union of any number of placed shapes)
- Materials: `Isotope`, `Element`, `Material`
- Shape functions: `inside`, `distance_to_in`, `distance_to_out`, `safety_to_in`, `safety_to_out`, `normal`, `extent`, `capacity`, `surface`
- Construction of hierarchical geometry models with `Volume`, `PlacedVolume` and `Assembly`
- GDML reader to input geometries (`read_gdml`)
- System of units in `Geom4hep.Units` (`using Geom4hep.Units; Box{Float64}(1cm, 2cm, 3cm)`)
- Flat geometry model for navigation on CPUs and GPUs (see below)
- 3D graphics support for shapes and geometry models with [Makie](https://docs.makie.org), loaded automatically as a package extension when a Makie backend is loaded
- Benchmarks of the shape functions…
