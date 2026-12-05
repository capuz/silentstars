---
repo: "AllogeneSSRD/ECM-ELF"
name: "ECM-ELF"
description: "Multi-backend ECM stage-1 & satge-2 engine (OpenCL · CUDA/CGBN · AVX-512 IFMA) with GMP-ECM & Prime95 savefile interop and a worktodo queue manager."
originalDescription: "Multi-backend ECM stage-1 & satge-2 engine (OpenCL · CUDA/CGBN · AVX-512 IFMA) with GMP-ECM & Prime95 savefile interop and a worktodo queue manager."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AllogeneSSRD/ECM-ELF"
language: "C++"
languages: ["C++", "C", "Python"]
languagePcts: [31, 27, 26]
topics: ["cuda", "ecm", "gimps", "opencl", "mersenne-primes", "elliptic-curves", "avx512", "integer-factorization"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-05-12T23:07:09Z"
lastCommitAt: "2026-12-05T18:56:26Z"
lastReleaseAt: "2026-12-05T18:53:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 54
maintainers: ["AllogeneSSRD"]
openGraphImageUrl: "https://opengraph.githubassets.com/56188d760f215ee7abfba257c16bd2677efb22ee417b4dd1ee80fe4116c6c5ab/AllogeneSSRD/ECM-ELF"
discussionCount: 0
---

# ECM-ELF

[English](https://github.com/AllogeneSSRD/ECM-ELF/blob/HEAD/README.en.md) | Chinese

ECM-ELF is a cross-platform elliptic curve factorization (ECM) toolkit. It supports Edwards curves with a Z₂ × Z₈ torsion subgroup and Montgomery curves in `param 0`, `2`, and `3`, and also supports Pollard P−1 Stage 1 for Mersenne numbers. The project runs on Windows, Linux, and Android, and its compute backends include CPU, GPU, and the AMD XDNA 2 NPU.

- **Stage 1** can select a backend based on the modulus bit width. GPU backends include CUDA CGBN, CUDA NTT, and OpenCL; CPU backends include GMP, AVX-512 IFMA, and optional GWNUM. Supported tasks can produce archives compatible with GMP-ECM or Prime95/Mprime so other programs can continue the computation. [Stage 1 usage](https://github.com/AllogeneSSRD/ECM-ELF/blob/HEAD/docs/usage/STAGE1.md)
- **Stage 2** uses fast polynomial algorithms on CPU and GPU, and can use available system memory or VRAM to enlarge the computation batch, improving throughput. [Stage 2 usage](https://github.com/AllogeneSSRD/ECM-ELF/blob/HEAD/docs/usage/STAGE2.md)
