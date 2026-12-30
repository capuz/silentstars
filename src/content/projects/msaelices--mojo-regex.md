---
repo: "msaelices/mojo-regex"
name: "mojo-regex"
description: "Mojo Regular Expressions Library"
readmeQualityOk: true
url: "https://github.com/msaelices/mojo-regex"
language: "Mojo"
languages: ["Mojo"]
languagePcts: [83]
stars: 18
forks: 5
openIssues: 6
closedIssues: 15
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-06-22T10:47:44Z"
lastCommitAt: "2026-12-30T11:08:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 66
maintainers: ["msaelices"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f56b18a9cec68bea93e1bf8ddb2cc2fcf1ab555347bf3540a79a303e07c06d0/msaelices/mojo-regex"
---

# Regex
Regular Expressions Library for Mojo

`mojo-regex` is a regex library featuring a hybrid DFA/lazy DFA engine architecture that automatically optimizes pattern matching based on complexity.

It aims to provide a similar interface as the [re](https://docs.python.org/3/library/re.html) stdlib package while leveraging Mojo's performance capabilities.

Faster than Python's C-based `re` module on all 76 shared benchmarks, and than Rust's `regex` crate on 87%.

## Installation

1. **Install [pixi](https://pixi.sh/latest/)**

2. **Add the channel** of [Mojo Forge](https://forge.mojolang.org) to your `pixi.toml`. It has to be before `conda-forge`, where `regex` is a Python library:

    ```toml
    [workspace]
    channels = ["https://forge.mojolang.org", "https://conda.modular.com/max", "conda-forge"]
    ```

3. **Add the package** (at the top level of your project):

    ```bash
    pixi add regex
    ```

If you use `mojo-regex` from the `modular-community` channel, change to this channel and package to update: that one stopped at 0.21.0. The imports are the same.
