---
repo: "BeamOfLight/cpython_internals_inspector"
name: "cpython_internals_inspector"
description: "Inspect CPython internal structures (dict, set, list, tuple, int): layout, pointers, probing emulation, and diff after mutations. Human-readable PrettyTable reports. CPython 3.11–3.15, internal headers, not a stable API."
readmeQualityOk: true
url: "https://github.com/BeamOfLight/cpython_internals_inspector"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [53, 21]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-11-27T05:55:47Z"
lastCommitAt: "2026-12-22T08:55:14Z"
lastReleaseAt: "2026-12-14T05:50:48Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 51
maintainers: ["BeamOfLight"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1474037243/b0650e9b-1ddc-418f-b529-b5c7bc16d17e"
---

[English](https://github.com/BeamOfLight/cpython_internals_inspector/blob/main/README.md) | [Русский](https://github.com/BeamOfLight/cpython_internals_inspector/blob/main/README.ru.md)

# CPython Internals Inspector

----

A tool for inspecting the internal layout of CPython objects:
dictionaries, sets, lists, tuples, and integers.

## ⚠️ Limitations

- Works **only with CPython 3.11 – 3.15**.
- Uses **internal headers** (`Include/internal/pycore_dict.h`,
  `pycore_setobject.h`, etc.), which are not a stable API. The build is
  tied to a specific CPython version and may break when moving to another
  minor version.
- Does not support free-threaded builds (`Py_GIL_DISABLED`).

## Supported types

| Type              | 3.11 | 3.12 | 3.13 | 3.14 | 3.15 |
|-------------------|:----:|:----:|:----:|:----:|:----:|
| `dict`            |  ✅  |  ✅  |  ✅  |  ✅  |  ✅  |
| `set`/`frozenset` |  ✅  |  ✅  |  ✅  |  ✅  |  ✅  |
| `list`            |  ✅  |  ✅  |  ✅  |  ✅  |  ✅  |
| `tuple`           |  ✅  |  ✅  |  ✅  |  ✅  |  ✅  |
| `int`             |  ✅  |  ✅  |  ✅  |  ✅  |  ✅  |

✅ — implemented, 🚧 — planned.

## Installation

```bash
pip install cpython_internals_inspector
```
