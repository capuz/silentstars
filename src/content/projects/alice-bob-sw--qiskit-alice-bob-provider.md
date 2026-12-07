---
repo: "Alice-Bob-SW/qiskit-alice-bob-provider"
name: "qiskit-alice-bob-provider"
description: "Qiskit provider to execute quantum circuits on Alice & Bob cat qubits"
readmeQualityOk: true
url: "https://github.com/Alice-Bob-SW/qiskit-alice-bob-provider"
homepage: "https://felis.alice-bob.com/docs/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["python", "qiskit", "quantum", "quantum-computing"]
stars: 49
forks: 12
openIssues: 1
closedIssues: 7
watchers: 3
contributors: 14
recentReleases: 0
createdAt: "2023-05-16T21:22:47Z"
lastCommitAt: "2026-12-07T13:42:50Z"
lastReleaseAt: "2025-03-27T11:48:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 57
maintainers: ["SBaderAB", "jbardaji-anb", "machjn"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a09bf77bcacc14d5c694a9f8d72857076ad7c1a42d4b6f6534f9880aea94c46/Alice-Bob-SW/qiskit-alice-bob-provider"
---

# Alice & Bob Qiskit provider

This project contains a provider that allows access to
[Alice & Bob](https://alice-bob.com/) QPUs and emulators using
the Qiskit framework.

Full documentation
[is available here](https://felis.alice-bob.com/docs/)
and sample notebooks using the provider
[are available here](https://github.com/Alice-Bob-SW/felis/tree/main/samples).

## Installation

You can install the provider using `pip`:

```bash
pip install qiskit-alice-bob-provider
```

`pip` will handle installing all the python dependencies automatically and you
will always install the latest (and well-tested) version.

The provider requires Python 3.10 to 3.13 and Qiskit 2.x (2.5 or a later 2.x
release).

## Migration from Qiskit 1.x

If your code was written for Qiskit 1.x, update it as follows:

- Replace `c_if` with `if_test`:

  ```python
  # Qiskit 1.x
  circ.x(0).c_if(0, 1)
  # Qiskit 2.x
  with circ.if_test((circ.clbits[0], 1)):
      circ.x(0)
  ```
