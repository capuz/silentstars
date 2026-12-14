---
repo: "emscripten-forge/pyjs-code-runner"
name: "pyjs-code-runner"
description: "A driver to run wasm code from an emscripten-forge conda environment like normal python code"
readmeQualityOk: true
url: "https://github.com/emscripten-forge/pyjs-code-runner"
language: "Python"
languages: ["Python"]
languagePcts: [85]
stars: 9
forks: 5
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2022-10-27T10:50:50Z"
lastCommitAt: "2026-12-14T10:05:51Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 79
undervaluedScore: 43
maintainers: ["DerThorsten", "anutosh491"]
openGraphImageUrl: "https://opengraph.githubassets.com/af7bb9ab85df97c1f56514cfa67e4192e7c7999b5a3dc13e7709000b059e5fb8/emscripten-forge/pyjs-code-runner"
---

# pyjs-code-runner

A driver to run python code in a wasm environment, almost like running vanilla python code.

## How it works

The script runs in a browser (playwright, main thread or web worker), driven by
the JavaScript of the pyjs npm package. Where pyjs and python come from:

* **a conda env** (`--conda-env`): an emscripten-forge env with **pyjs >= 6**.
  Its runtime and the npm JavaScript (`lib_js/pyjs/npm`, shipped by the pyjs
  conda package) are used, and the env is packed with empack. So exactly what
  is installed there runs, e.g. a python, pyjs and a package that were just
  built locally. This is what `pytester` (emscripten-forge recipe tests) uses.
* **an npm package** (`--pyjs-npm @scope/pyjs@6.0.0`, or a local package
  directory / `.tgz`): its own runtime and environment; extra conda packages
  with `--package <spec>` (repeatable) are installed at runtime.

Directories are mounted with `--mount <host dir>:<path in the browser>`.
pyjs < 6 envs are not supported anymore (use pyjs-code-runner 3.x).

## Installation

`pyjs_code_runner` is on conda-forge:

```bash
mamba install -c conda-forge pyjs_code_runner
playwright install chromium
```
