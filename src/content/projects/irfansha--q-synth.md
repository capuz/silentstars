---
repo: "irfansha/Q-Synth"
name: "Q-Synth"
description: "Tools for quantum circuits synthesis, optimization and others."
readmeQualityOk: true
url: "https://github.com/irfansha/Q-Synth"
language: "OpenQASM"
languages: ["OpenQASM", "Python"]
languagePcts: [78, 20]
stars: 27
forks: 8
openIssues: 4
closedIssues: 6
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2023-07-29T07:38:19Z"
lastCommitAt: "2026-12-07T12:33:38Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 92
undervaluedScore: 31
maintainers: ["rasmusbagge"]
openGraphImageUrl: "https://opengraph.githubassets.com/a95a81b298ca0162ec0aa4dca63a7e0e2908f6682270d7df45eb125ada286725/irfansha/Q-Synth"
discussionCount: 0
---

# Quantum-Circuit Synthesis - Q-Synth v6.0

A state-of-the-art, open-source, optimal quantum circuit synthesis tool.
This tool provides four main functionalities: 
- Optimal Layout Synthesis, 
- Optimal CNOT (Re)Synthesis,
- Optimal CNOT+Rz (Re)Synthesis, and 
- Optimal Clifford (Re)Synthesis.

## Key Features
- Layout Synthesis with Classical Planning and SAT, optimizing CNOT-count/depth (v1.0, v2.0, v4.0).
- Layout aware CNOT (Re)Synthesis with Planning, SAT and QBF, optimizing CNOT-count/depth (v3.0).
- Layout aware Clifford (Re)Synthesis with SAT, optimizing CNOT-count/depth (v5.0).
- CNOT and Clifford re-synthesis can be applied to slices in a peephole synthesis (v3.0, v5.0)
- Scalable layout synthesis for large platforms via maximal subarchitectures (v4.0).
- Optimal Clifford (Re)Synthesis via Planning, with combined CNOT-count + 1q-count optimization (v6.0).
- Optimal CNOT+Rz (Re)Synthesis with SAT, optimizing CNOT-count/depth (v6.0).
- All features are available through an API with simple pip-installation, and through the command line interface.

## Getting started

Q-Synth can be installed using pip:
> **Recommended:** Please use a fresh python virtual environment.
