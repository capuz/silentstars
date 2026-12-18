---
repo: "auralis-project/auralis"
name: "auralis"
description: "Hybrid auralization engine for room and outdoor acoustics."
readmeQualityOk: true
url: "https://github.com/auralis-project/auralis"
homepage: "https://auralis.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["acoustics", "ambisonics", "audio", "auralization-engine", "binaural", "cuda", "fdtd", "machine-learning", "python", "raytracing"]
stars: 108
forks: 24
openIssues: 2
closedIssues: 0
watchers: 11
contributors: 1
recentReleases: 0
createdAt: "2026-11-25T15:05:16Z"
lastCommitAt: "2026-12-18T09:54:23Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 26
maintainers: ["auralis-project"]
openGraphImageUrl: "https://opengraph.githubassets.com/6fb604d591c8201587a079361445b06bbc6829b93af01be67a0fa13fe8fa4c7f/auralis-project/auralis"
---

src="https://img.shields.io/badge/Documentation-FFC837?style=for-the-badge">
      src="https://img.shields.io/badge/MCP_server-275EAA?style=for-the-badge">
      src="https://img.shields.io/badge/Notebooks-6946A5?style=for-the-badge">

Auralis turns 3D models of rooms and outdoor spaces into impulse responses and binaural audio.
It combines wave simulation at low frequencies with ray tracing at high frequencies.

## Auralis vs. Treble on BRAS

| Measurement reference | Auralis wins | Treble wins | Unresolved |
| --- | :---: | :---: | :---: |
| Measured curves in Treble’s published plots |  | 0 | 0 |
| Original BRAS recordings |  | 1 | 1 |

[plots]: https://img.shields.io/badge/50%20%2F%2050-087779?style=flat-square
[recordings]: https://img.shields.io/badge/48%20%2F%2050-087779?style=flat-square

Both rows score the same predictions across seven BRAS scenes. Settings vary by study.
Some differences are smaller than the uncertainty in reading the plots.

[Results and methods](https://github.com/auralis-project/auralis/blob/HEAD/docs/validation/bras-repeat.md) ·
[Reproduce the scores](https://github.com/auralis-project/auralis/blob/HEAD/benchmarks/README.md)
