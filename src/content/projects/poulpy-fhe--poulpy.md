---
repo: "poulpy-fhe/poulpy"
name: "poulpy"
description: "A backend agnostic modular FHE library over the Torus using bivariate polynomial representation"
readmeQualityOk: true
url: "https://github.com/poulpy-fhe/poulpy"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 97
forks: 23
openIssues: 8
closedIssues: 179
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2024-12-04T09:53:09Z"
lastCommitAt: "2026-12-04T20:24:06Z"
lastReleaseAt: "2026-01-17T06:51:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 49
maintainers: ["Pro7ech", "jdumezy", "Janmajayamall"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ef6858ae333127ec1c962e7c5a44ab453f789d0e795498c0b0a213406434433/poulpy-fhe/poulpy"
---

# 🐙 Poulpy

📖 **[poulpy.dev](https://www.poulpy.dev/)**: [quickstart](https://www.poulpy.dev/docs/quickstart/), [architecture](https://www.poulpy.dev/architecture/), [layouts](https://www.poulpy.dev/layouts/), [benchmarks](https://www.poulpy.dev/benchmarks/), [ecosystem](https://www.poulpy.dev/ecosystem/) and the [documentation](https://www.poulpy.dev/docs/) for CKKS, binary FHE, security and the API.

**Poulpy** is a **fast and modular** FHE library that implements Ring-Learning-With-Errors based homomorphic encryption over the Torus. It adopts the bivariate polynomial representation proposed in [Revisiting Key Decomposition Techniques for FHE: Simpler, Faster and More Generic](https://eprint.iacr.org/2023/771) to represent Torus polynomials. Compared with the residue number system (RNS), this representation provides simpler and more reusable arithmetic, a **common plaintext space** for all schemes, and native bridges between schemes. Poulpy also decouples scheme implementations from the polynomial arithmetic backend by being built from the ground up around a **hardware abstraction layer**.
