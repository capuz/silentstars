---
repo: "posit-dev/shinylive"
name: "shinylive"
description: "Run Shiny on Python and R (compiled to wasm) in the browser"
readmeQualityOk: true
url: "https://github.com/posit-dev/shinylive"
homepage: "https://shinylive.io/py/examples/"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [67, 23]
stars: 253
forks: 25
openIssues: 65
closedIssues: 49
watchers: 11
contributors: 26
recentReleases: 0
createdAt: "2022-04-29T22:29:25Z"
lastCommitAt: "2026-12-04T04:40:19Z"
lastReleaseAt: "2023-04-19T19:37:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 28
maintainers: ["schloerke", "jat255", "karangattu"]
openGraphImageUrl: "https://opengraph.githubassets.com/6234cacf8c0735d2e02b9aaaf23fde8df4d97c875b135d6d28cc7d4b748a1ea2/posit-dev/shinylive"
---

# Shinylive

Code for deploying Shiny applications that will run completely in the browser, using Pyodide and webR (Python and R compiled to WebAssembly).

- Current semi-stable version (deployed from `deploy` branch of this repo):
  - R: https://shinylive.io/r/examples/
  - Python: https://shinylive.io/py/examples/
- Latest dev version (deployed from `main` branch of this repo):
  - R: https://posit-dev.github.io/shinylive/r/examples/
  - Python: https://posit-dev.github.io/shinylive/py/examples/

## Prerequisites

Building Shinylive requires NodeJS.

## Build instructions

You must first initialize the git submodules. This only needs to be done once:

```bash
make submodules
```

After that, you can simply run `make all`:

```bash
make all
```

To build and serve the live Python Examples page:

```bash
make serve
```

To build and serve the live R Examples page:

```bash
make serve-r
```

This will also watch the source files in `src/` for changes, and will rebuild and auto-reload the web page when the files change.

To build the shinylive.tar.gz distribution file:

```bash
make dist
```

You may occasionally need to clean out the built artifacts and rebuild:
