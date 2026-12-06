---
repo: "seantalts/stanli"
name: "stanli"
description: "stanli, the Stan Language Interpreter: op-graph executor over precompiled stan-math kernels. Compile and sample Stan models with no C++ toolchain."
readmeQualityOk: true
url: "https://github.com/seantalts/stanli"
homepage: "https://seantalts.github.io/stanli/"
language: "C++"
languages: ["C++"]
languagePcts: [58]
stars: 65
forks: 7
openIssues: 6
closedIssues: 97
watchers: 3
contributors: 7
recentReleases: 0
createdAt: "2026-08-05T15:37:04Z"
lastCommitAt: "2026-12-06T12:23:28Z"
lastReleaseAt: "2026-08-15T19:59:53Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 38
maintainers: ["seantalts", "janfreyberg"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6812538a3c95751bad0114f5f5a7081200a78ad0f369036fd48668ffa190ce3/seantalts/stanli"
---

# stanli

Stanli is a Stan Language Interpreter. It uses upstream Stan code from Stan
Math, the Stan services and algorithms, and the Stan compiler, but it does not
require a C++ toolchain. We benchmarked it on 402
real models. On the median model, gradients are **2.32x**
faster than CmdStan's and total end-to-end compilation+sampling is **24x**
faster ([benchmarks](https://github.com/seantalts/stanli/blob/HEAD/docs/benchmarks.md)).

stanli lowers each model into an optimized graph of operations over precompiled Stan Math
kernels. Stan's own NUTS sampler then runs on that graph. We check log
densities and gradients against CmdStan's on hundreds of models.

**Try it in your browser, no install:**
[seantalts.github.io/stanli](https://seantalts.github.io/stanli/). The demo
page compiles the Eight Schools model and draws 1,000 posterior samples in
about 120 ms, which is ~2x slower than native Python and R packages, but everything runs in your browser in the demo.
There are also npm and webr packages to use the WASM build.

## Install

There are several interface packages. Each one wraps the same shared library, so a
model gives the same draws from any of them.
