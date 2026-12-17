---
repo: "jbearak/raven"
name: "raven"
description: "Static analyzer for R"
readmeQualityOk: true
url: "https://github.com/jbearak/raven"
language: "Rust"
languages: ["Rust"]
languagePcts: [73]
topics: ["diagnostics", "jags", "language-server", "linter", "lsp", "r", "rmarkdown", "rstats", "rust", "stan"]
stars: 18
forks: 1
openIssues: 42
closedIssues: 219
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-30T02:02:08Z"
lastCommitAt: "2026-12-17T05:30:56Z"
lastReleaseAt: "2026-03-18T17:47:13Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 56
maintainers: ["jbearak"]
openGraphImageUrl: "https://opengraph.githubassets.com/3365cd568ec341700b8d6fccfc975f1b71eb910a923adb7a756f8a5aaa23eca7/jbearak/raven"
---

# Raven

Raven finds undefined variables and broken `source()` chains in R code, across files and as you type, without running your code. It is a language server for R, so the same analysis drives completion, go to definition, find references, and hover in VS Code, Neovim, Zed, or any editor that speaks the Language Server Protocol. A command-line `raven check` runs it in CI.

Here, `analysis.R` sources `helpers.R`, which defines `clean_names()`:

```r
source("helpers.R")

survey <- clean_names(read.csv("survey.csv"))
summary(servey$age)

plot(fit)
fit <- lm(age ~ income, data = survey)
```

```console
$ raven check .
analysis.R:4:9 warning: servey is not defined [undefined-variable]
analysis.R:6:6 warning: fit is used before it is defined (defined on line 7) [undefined-variable]
2 issues (0 errors, 2 warnings, 0 infos, 0 hints, 0 notes)
```

*The same check in VS Code, from the [Getting started](https://github.com/jbearak/raven/blob/HEAD/docs/getting-started.md) tutorial (Raven 0.21.1).*
