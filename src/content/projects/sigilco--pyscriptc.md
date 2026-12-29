---
repo: "sigilco/pyscriptc"
name: "pyscriptc"
description: "Compile annotated Python to native binaries. Typed subset, opt-in CPython fallback."
readmeQualityOk: true
url: "https://github.com/sigilco/pyscriptc"
homepage: "https://pyscriptc.dev"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["aot", "compiler", "cpython", "llvm", "native-binary", "python", "python314", "zig"]
stars: 26
forks: 1
openIssues: 138
closedIssues: 760
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-14T16:57:06Z"
lastCommitAt: "2026-12-29T12:40:49Z"
lastReleaseAt: "2026-10-24T10:17:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine", "under_pressure"]
healthScore: 96
undervaluedScore: 50
maintainers: ["espetro", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2429e7bf6af37af330038472ac9f55a453d6691a543487213d79689b9f58ea48/sigilco/pyscriptc"
fundingLinks: ["CUSTOM:https://buy.polar.sh/polar_cl_Mv1gdlG7bw3I70EC9IHtfeSHJj4PEKvA7JAUz23CFhj"]
discussionCount: 0
---

pyscriptc compiles typed Python to native executables. Types are checked from your annotations and type hints, then lowered to machine code for supported code; outside the supported subset the compiler names the refusal with a stable PSxxxx diagnostic.

### Install

```bash
uv tool install pyscriptc
```

Or with pip: `pip install pyscriptc`. PyPI: https://pypi.org/project/pyscriptc/

### Quick start

```python
# hello.py
def main() -> None:
    print("hello from a native binary")

if __name__ == "__main__":
    main()
```

```bash
pyscriptc run hello.py
```

Live per-module and per-library support status: the [compat site](https://pyscriptc.dev/compat/).

How pyscriptc compares with the bundlers, the other Python compilers and PyPy: the [comparison page](https://pyscriptc.dev/compare/).
