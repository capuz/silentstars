---
repo: "munich-quantum-toolkit/qecc"
name: "qecc"
description: "MQT QECC - Tools for Quantum Error Correcting Codes"
readmeQualityOk: true
url: "https://github.com/munich-quantum-toolkit/qecc"
homepage: "https://mqt.readthedocs.io/projects/qecc"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["quantum-error-correction", "quantum-information-theory", "ldpc-codes", "mqt", "qiskit", "tum"]
stars: 242
forks: 41
openIssues: 14
closedIssues: 60
watchers: 4
contributors: 20
recentReleases: 0
createdAt: "2022-04-21T06:43:40Z"
lastCommitAt: "2026-11-30T12:29:28Z"
lastReleaseAt: "2023-09-29T13:30:41Z"
status: "thriving"
tags: ["funded"]
healthScore: 95
undervaluedScore: 41
maintainers: ["renovate[bot]", "lsschmid", "denialhaag"]
openGraphImageUrl: "https://opengraph.githubassets.com/00a419a33a798aeb5101acf2ae43b7db4c620bce606576a20642af67a1eb8d3e/munich-quantum-toolkit/qecc"
fundingLinks: ["GITHUB:https://github.com/munich-quantum-toolkit"]
discussionCount: 3
---

# MQT QECC - A tool for Quantum Error Correcting Codes

MQT QECC is a tool for quantum error correcting codes and numerical simulations.
It is part of the [_Munich Quantum Toolkit (MQT)_](https://mqt.readthedocs.io).

## Key Features

- Decode (triangular) color codes and conduct respective numerical simulations.
  - The decoder is based on an analogy to the classical LightsOut puzzle and
    formulated as a MaxSAT problem. The SMT solver Z3 is used to determine
    minimal solutions of the MaxSAT problem, resulting in minimum-weight
    decoding estimates.
- Decode bosonic quantum LDPC codes and conduct numerical simulations for analog
  information decoding under phenomenological (cat qubit) noise.
- Synthesize non-deterministic and deterministic fault-tolerant state
  preparation circuits for qubit CSS codes.
- Find the minimum number of code switching operations and their placement in a
  given quantum circuit that employs code switching as a way to implement
  logical operations fault-tolerantly.
- Performing lattice surgery compilation for the color code for CNOT + T
  circuits with static or movable qubits.
