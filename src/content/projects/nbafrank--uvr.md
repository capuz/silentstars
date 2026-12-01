---
repo: "nbafrank/uvr"
name: "uvr"
description: "An extremely fast R package manager, written in Rust. The R equivalent of uv for Python."
readmeQualityOk: true
url: "https://github.com/nbafrank/uvr"
homepage: "https://nbafrank.github.io/uvr/"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["bioconductor", "cli", "cran", "package-manager", "r", "renv", "rstats", "rust"]
stars: 378
forks: 21
openIssues: 20
closedIssues: 229
watchers: 4
contributors: 13
recentReleases: 0
createdAt: "2026-03-16T23:12:42Z"
lastCommitAt: "2026-12-01T21:45:27Z"
lastReleaseAt: "2026-04-23T01:30:33Z"
status: "thriving"
tags: ["funded"]
healthScore: 94
undervaluedScore: 31
maintainers: ["nbafrank", "gdevenyi", "Muhtasim-Munif-Fahim"]
openGraphImageUrl: "https://opengraph.githubassets.com/22a39d2c8b81d382edb02a4427de5b5083d12337f83dbd3dbae367321debb1b5/nbafrank/uvr"
fundingLinks: ["KO_FI:https://ko-fi.com/nbafrank"]
---

# uvr <img src="https://raw.githubusercontent.com/nbafrank/uvr/HEAD/r-package/man/figures/logo.png" align="right" height="139" alt="uvr hex logo" />

A fast R package and project manager, written in Rust.

---

`uvr` brings uv-style project management to R: a `uvr.toml` manifest, a reproducible `uvr.lock` lockfile, and a per-project isolated library. Packages install from pre-built [P3M](https://packagemanager.posit.co/) binaries by default — no compilation, no waiting — with automatic fallback to CRAN source. R versions are managed per-project with no `sudo` required.

1.  Linux / MacOS

    ``` sh
    curl -fsSL https://raw.githubusercontent.com/nbafrank/uvr/main/install.sh | sh
    ```

2.  Windows

    ``` powershell
    irm https://raw.githubusercontent.com/nbafrank/uvr/main/install.ps1 | iex
    ```

Here's a following demo of `uvr`: 

``` sh
$ uvr init my-analysis
$ uvr add ggplot2 dplyr tidymodels
$ uvr sync          # installs from lockfile, idempotent
$ uvr run analysis.R
```

(Checksum-verified install to `~/.local/bin`; Windows and other options under [Installation](#installation).)
