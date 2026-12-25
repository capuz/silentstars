---
repo: "tanaylab/misha"
name: "misha"
description: "Genomic data analysis suite"
readmeQualityOk: true
url: "https://github.com/tanaylab/misha"
homepage: "https://tanaylab.github.io/misha/"
language: "R"
languages: ["R", "C++"]
languagePcts: [63, 36]
topics: ["genomic-data-analysis"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 19
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2019-08-25T09:20:51Z"
lastCommitAt: "2026-12-25T10:50:28Z"
lastReleaseAt: "2025-03-06T19:09:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 88
maintainers: ["aviezerl"]
openGraphImageUrl: "https://opengraph.githubassets.com/309802fe063706dbd96b7d4d5c297740c78273ac846eea899ef46e54ccc696e6/tanaylab/misha"
---

# misha

status](https://www.r-pkg.org/badges/version/misha)](https://CRAN.R-project.org/package=misha)

The `misha` package is a toolkit for analysis of genomic data. it
implements an efficient data structure for storing genomic data, and
provides a set of functions for data extraction, manipulation and
analysis.

## Use it from Claude Code or Codex

Install the misha plugin from inside your agent, then ask it for what you need in plain words: it installs misha, sets up a genome and writes the code, following the misha guides.

**Claude Code** (type in the session):

```
/plugin install misha --marketplace tanaylab/misha
/reload-plugins
```

(Before Claude Code 2.1.275: `/plugin marketplace add tanaylab/misha`, then `/plugin install misha@misha`.)

**Codex**: type `/plugins`, choose *Add marketplace*, enter `tanaylab/misha` and install `misha`. Or from a shell: `codex plugin marketplace add tanaylab/misha && codex plugin add misha@misha`. Start a new session to load it.

Then, for example:

> Install misha and open the example database.
>
> Get hg38 into /data/genomes and plot the GC content around TSSs.
