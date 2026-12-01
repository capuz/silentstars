---
repo: "vitsalis/PyCG"
name: "PyCG"
description: "Static Python call graph generator"
readmeQualityOk: true
url: "https://github.com/vitsalis/PyCG"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [58, 41]
topics: ["callgraph", "python", "static-analysis", "program-analysis", "call-graphs", "pycg"]
stars: 367
forks: 74
openIssues: 0
closedIssues: 49
watchers: 2
contributors: 8
recentReleases: 1
createdAt: "2020-12-15T19:50:07Z"
lastCommitAt: "2026-12-01T11:58:55Z"
lastReleaseAt: "2026-11-29T07:29:03Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 40
maintainers: ["vitsalis"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6d0a6446d96a386e355dfb3ea647278f0da4d02f1ee058ac40a6b2af5946610/vitsalis/PyCG"
---

# PyCG - Practical Python Call Graphs

PyCG generates the call graph of a Python package with a fully static
analysis: it never imports or runs the code that it analyses. It follows the
values that a program passes around (functions, classes, instances,
containers).

```mermaid
flowchart LR
    src["Python package"] --> pycg["PyCG: static analysis"]
    stubs["Type stubs of outside code"] --> pycg
    pycg --> out["Call graph as JSON"]
```

| It resolves | Through |
|---|---|
| Higher-order calls | variables, arguments, return values, attributes, containers |
| Methods | class hierarchies, `super()`, decorators, properties, descriptors |
| Calls without a call expression | `for`, `with`, operators, subscripts, `await` and others |
| Imports inside the package | followed automatically |
| Calls into outside code | the builtins, the standard library, other packages, named through type stubs |

[docs/design.md](https://github.com/vitsalis/PyCG/blob/HEAD/docs/design.md) describes the analysis.

## Results

Measured by CI on main at commit f30b608a:
