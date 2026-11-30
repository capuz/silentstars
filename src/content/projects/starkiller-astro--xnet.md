---
repo: "starkiller-astro/XNet"
name: "XNet"
description: "A nuclear reaction network code for astrophysical applications"
readmeQualityOk: true
url: "https://github.com/starkiller-astro/XNet"
homepage: "http://eagle.phys.utk.edu/xnet/trac/"
language: "Fortran"
languages: ["Fortran"]
languagePcts: [81]
stars: 16
forks: 7
openIssues: 2
closedIssues: 3
watchers: 6
contributors: 11
recentReleases: 0
createdAt: "2019-02-27T22:11:37Z"
lastCommitAt: "2026-11-30T19:29:16Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 67
maintainers: ["jaharris87"]
openGraphImageUrl: "https://opengraph.githubassets.com/9682c21909059f68bb26505462c5dbc90c3d2af4a47ec0f24ff0e1f6af710c24/starkiller-astro/XNet"
---

# XNet

XNet is a thermonuclear reaction network for astrophysical nucleosynthesis,
written in portable Fortran. It evolves nuclear abundances for an arbitrary
species set using implicit Backward Euler or Gear BDF integration and
selectable dense or sparse linear-algebra backends, across laptops, multicore
CPUs (MPI and OpenMP), and GPUs (CUDA/OpenACC and HIP/OpenMP target).

XNet supports two primary workflows:

- **Standalone post-processing** with `xnet`, driven by `controls.nml` for
  thermodynamic trajectories such as Lagrangian tracer-particle histories.
  The build also provides `xnse` for NSE calculations and `net_setup` for
  preparing networks.
- **Embedded library integration** (`libxnet` and the `xnet_api` Fortran
  module), for multiphysics codes such as CHIMERA and Flash-X.

See the [v9 release notes and migration guide](https://github.com/starkiller-astro/XNet/blob/HEAD/doc/v9-release-notes.md) for
what changed since v8.0, migration steps, and checked platform limits.

## Building XNet

Run GNU Make from the repository root. The default GNU optimized build places
programs under `build/GNU-OPT/bin/`:

```bash
make -j
```
