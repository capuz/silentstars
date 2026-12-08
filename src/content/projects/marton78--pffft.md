---
repo: "marton78/pffft"
name: "pffft"
description: "A fork of Julien Pommier's Pretty Fast FFT (PFFFT) library, with several additions"
readmeQualityOk: true
url: "https://github.com/marton78/pffft"
language: "C"
languages: ["C"]
languagePcts: [64]
topics: ["cpp", "c", "fft", "pffft", "fft-library", "convolution", "dsp", "fast-convolution"]
stars: 398
forks: 98
openIssues: 4
closedIssues: 61
watchers: 14
contributors: 25
recentReleases: 4
createdAt: "2015-09-30T15:55:33Z"
lastCommitAt: "2026-12-08T18:02:39Z"
lastReleaseAt: "2026-11-29T09:10:02Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 41
maintainers: ["marton78"]
openGraphImageUrl: "https://opengraph.githubassets.com/2bfd8d97c78b8d5823e10b87061e42382a7a09b4246b3530b4a2b8b4660828bb/marton78/pffft"
---

---

# PFFFT: A Pretty Fast FFT

---

- [Brief description](#brief-description)
- [Origin and design](#origin-and-design)
- [The code](#the-code)
- [CMake](#cmake)
- [Using pffft in your CMake project](#using-pffft-in-your-cmake-project)
- [Performance and architecture notes](#performance-and-architecture-notes)
- [Benchmarks](#benchmarks)
- [History and changes](#history-and-changes)
- [Appendix: upstream commit map](#appendix-upstream-commit-map)

---

## Brief description

PFFFT does 1D Fast Fourier Transforms, of single and double precision real
and complex vectors. It is fast, correct, and small. The license is BSD-like.

PFFFT was written by Julien Pommier; his original library is hosted on
[Bitbucket](https://bitbucket.org/jpommier/pffft/). This fork adds
double precision, further SIMD backends, a C++ wrapper, CMake support,
fast convolution, and a few DSP functions. Changes made to the original since
the fork have been cherry-picked where applicable, see the
[upstream commit map](#appendix-upstream-commit-map).

It supports these platforms and SIMD instruction sets:
