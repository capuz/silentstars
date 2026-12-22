---
repo: "discindo/r2lambda"
name: "r2lambda"
description: "Deploy an R script as AWS lambda from the R console"
readmeQualityOk: true
url: "https://github.com/discindo/r2lambda"
homepage: "https://discindo.github.io/r2lambda/"
language: "R"
languages: ["R"]
languagePcts: [100]
topics: ["aws", "aws-lambda", "r"]
stars: 33
forks: 3
openIssues: 1
closedIssues: 19
watchers: 3
contributors: 2
recentReleases: 3
createdAt: "2023-01-30T16:50:35Z"
lastCommitAt: "2026-12-22T20:21:12Z"
lastReleaseAt: "2026-11-07T16:37:07Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 96
undervaluedScore: 67
maintainers: ["novica", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/595226138/f7d5776d-6013-45b6-9f0f-2892336c5f8e"
fundingLinks: ["KO_FI:https://ko-fi.com/discindo"]
discussionCount: 1
---

# r2lambda <img src="https://raw.githubusercontent.com/discindo/r2lambda/HEAD/man/figures/logo.svg" align="right" height="139" alt="" />

The goal of `r2lambda` is to make it easier to go from an `R` script
to a deployed `AWS Lambda` function.

## System requirements

`r2lambda` calls two programs outside R. They are the same on Linux,
macOS and Windows; only how you install them differs.

- [Docker](https://docs.docker.com/get-docker/) with the
  [buildx](https://docs.docker.com/build/concepts/overview/#buildx)
  plugin, to build, run and push images. On macOS and Windows, install
  Docker Desktop, which includes buildx; on Windows, use its default
  Linux containers. On Linux, install Docker Engine and the buildx
  plugin, which some distributions package separately, e.g.
  `docker-buildx`. The `docker` command must be on the `PATH` and the
  Docker daemon must be running.
- [curl](https://curl.se/) 7.71 or later, used by `test_lambda()` to
  call the local container. macOS and current Windows 10 and 11 include
  it; on Linux, install it with your package manager. Check the version
  with `curl --version`.

## Installation

### From CRAN

``` r
install.packages("r2lambda")
```
