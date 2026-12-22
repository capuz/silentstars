---
repo: "KonstantinosKr/delta"
name: "delta"
description: "A rigid body contact dynamics DEM simulator for non-spherical particles."
readmeQualityOk: true
url: "https://github.com/KonstantinosKr/delta"
language: "C++"
languages: ["C++"]
languagePcts: [90]
topics: ["particles", "peano", "grid", "hpc", "openmp", "simd", "tbb"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2015-11-18T02:44:00Z"
lastCommitAt: "2026-12-22T20:22:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 76
maintainers: ["KonstantinosKr"]
openGraphImageUrl: "https://opengraph.githubassets.com/17dbd112d864a0188eccbb2e407c37a58cc5d02815e0472896d4f5f4fd25039f/KonstantinosKr/delta"
---

# Delta

## Major updates

- 2026-12-22: Hopper benchmark speedups — adaptive grid shortlist cache,
  half-halo reach fix, solver-independent ObstacleBvh filtering, hybrid
  scratch/whole-body prechecks and skipped sphere updates. `hopper_sph10000`
  total 219.4 s → 34.8 s (6.3×), `hopper_gran1000` 85.9 s → 60.1 s (1.4×).
  See the "Hopper benchmark improvements" section below and
  `docs/benchmarks/improvement_*.png`.
Hopper video refresh — smaller compact hopper mouths, tighter
  zoom framing, domain floor boundary clamped at y=0 so the pile rests on the
  floor, and ~4× longer videos (~500 frames, ~33 s). Re-rendered all adaptive
  scenarios including `hopper_sph10000.mp4` and `hopper_gran1000.mp4`. See
  `tools/scenarios/README.md` and `output/videos/`.
- 2026-12-22: Serial broadphase reach fix (half-halo sum + skin instead of
  full halo diameters; 2.2× over-reach removed) and lightweight collision
  partner snapshot (no full `ParticleRecord` copy per contact pair). Hopper
  probe: ~2.4× faster at 1 thread (~197 → ~83 ms/step), ~1.6× at 16 threads
  (~106 → ~66 ms); candidates 739k → 87k, identical contacts, 18/18 ctest.
