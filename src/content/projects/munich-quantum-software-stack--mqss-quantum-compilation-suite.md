---
repo: "Munich-Quantum-Software-Stack/MQSS-Quantum-Compilation-Suite"
name: "MQSS-Quantum-Compilation-Suite"
description: "MLIR based Compiler Passes for Optimizing and Transforming Quantum Circuits"
readmeQualityOk: true
url: "https://github.com/Munich-Quantum-Software-Stack/MQSS-Quantum-Compilation-Suite"
language: "C++"
languages: ["C++"]
languagePcts: [70]
topics: ["llvm", "mlir", "quantum-computing", "quantum-compiler", "mlir-dialect", "quantum-compilation"]
stars: 7
forks: 6
openIssues: 6
closedIssues: 19
watchers: 2
contributors: 22
recentReleases: 5
createdAt: "2024-02-07T13:49:39Z"
lastCommitAt: "2026-11-30T15:16:38Z"
lastReleaseAt: "2026-11-10T08:19:21Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 68
maintainers: ["akshay9594", "marhvera", "mdepasca-mqv"]
openGraphImageUrl: "https://opengraph.githubassets.com/16aba9019e73a7d91094498f178280d0e233c00593c707ebe025d7fbafc0986a/Munich-Quantum-Software-Stack/MQSS-Quantum-Compilation-Suite"
---

# Munich Quantum Software Stack (MQSS)-Quantum Compilation Suite

This repository contains a collection of compiler passes integrated into the MQSS to optimize,
transform, and lower quantum programs to instructions compliant with target Quantum devices. The
passes in this suite operate on quantum circuits represented using the state-of-the-art
[Multi-Level Intermediate Representation (MLIR)](https://mlir.llvm.org) framework.

The passes operate on either the quake MLIR dialect by Nvidia
[cudaq-quantum](https://github.com/NVIDIA/cuda-quantum) or catalyst-quantum dialect by
[pennlylane-catalyst](https://github.com/PennyLaneAI/catalyst).

bugs.</span>

## Key features

1. **Representation-Agnostic Optimizations**: Apply the same passes across multiple MLIR dialects.

2. **Cross-framework support**: Works with ecosystems like cudaq-quantum and Catalyst.

3. **Write once, reuse everywhere**: Shared optimization logic across compiler representations.

4. **Built to extend**: Add new passes without redesigning the framework.

5. **Native-IR interoperability**: Connect frameworks without replacing their IRs/dialects.
