---
repo: "xywei/volumential"
name: "volumential"
description: "Fast volume potential computation via FMM."
readmeQualityOk: true
url: "https://github.com/xywei/volumential"
homepage: "https://xywei.github.io/volumential/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 3
openIssues: 4
closedIssues: 68
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2019-09-06T23:48:21Z"
lastCommitAt: "2026-12-26T23:34:12Z"
lastReleaseAt: "2026-12-25T14:14:17Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 95
maintainers: ["xywei", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b7e16e7e2bbc1ea128467e0cabbb537bdf73d6bcb12d4801f1e92ce1b6a3566/xywei/volumential"
---

# Volumential

Volumential (**VOLUME** pote**NTIAL**) evaluates 1D, 2D, and 3D volume
potentials over uniform and 2:1-balanced adaptive box trees on OpenCL GPUs and
CPUs, with an optional Native-C AVX-512 CPU path (`backend="loopty-c"` on
supported lower-level DMK/Box-DMK and `PDEConformingConfig` APIs — not a
`VolumePotentialSource` backend; see [device selection][docs-device]):

- **First-class Pytential interoperability** via `VolumePotentialSource` and
  `V(kernel, density, ...)`, enabling seamless composition with boundary layer
  potentials and GMRES solvers (`scipy_op`).
