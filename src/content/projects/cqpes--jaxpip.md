---
repo: "CQPES/JaxPIP"
name: "JaxPIP"
description: "Permutation Invariant Polynomials (PIPs) in JAX"
readmeQualityOk: true
url: "https://github.com/CQPES/JaxPIP"
homepage: "https://doi.org/10.1021/acs.jctc.6c01659"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 8
forks: 2
openIssues: 1
closedIssues: 10
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2023-12-11T02:14:45Z"
lastCommitAt: "2026-12-17T10:19:43Z"
lastReleaseAt: "2026-10-01T15:48:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 68
maintainers: ["mizu-bai"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed42b4aa91031f9fb467ae4f307f979c4860577c8e0c662d6a62482d63c70cf7/CQPES/JaxPIP"
---

# JaxPIP

Permutation Invariant Polynomials (PIPs) in JAX

Author: mizu-bai

If JaxPIP helps your work, please cite correctly.

> Li, J.; Song, K.; Guo, H.; Li, J. Efficient Tensorized Evaluation of Permutation Invariant Polynomials for Representing Potential Energy Surfaces. _J. Chem. Theory Comput_. **2026**, _22_ (19), 9940–9953. https://doi.org/10.1021/acs.jctc.6c01659.

## Usage

### Available Basis Sets

Refer to the [`JaxPIP-Basis-Library`](https://github.com/CQPES/JaxPIP-Basis-Library) for ready-to-use basis sets (including converted MSA PIPs and collected FIs).

### Command Line Interface (CLI)

Convert an MSA `.BAS` file to JaxPIP JSON format:

```bash
$ jaxpip bas2json /path/to/MSA.BAS [/path/to/jaxpip.json | /path/to/jaxpip.json.gz] [--gz]
```

Convert between `.BAS`, `.json`, `.json.gz`, and `.npz` formats:

```bash
$ jaxpip convert /path/to/input.json.gz /path/to/output.npz
$ jaxpip convert /path/to/MSA.BAS /path/to/output.npz
```

Generate an MSA PIP basis directly (no `.BAS` / MSA binary required):

```bash
$ jaxpip gen --mol 2_1 --degree 5 [/path/to/basis.json] [--gz]
$ jaxpip gen --mol 4_1 --degree 3 --npz [/path/to/basis.npz]
```
