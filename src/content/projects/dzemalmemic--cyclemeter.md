---
repo: "DzemalMemic/cyclemeter"
name: "cyclemeter"
description: "C++ library for measuring latency and hardware performance counters in named code regions."
readmeQualityOk: true
url: "https://github.com/DzemalMemic/cyclemeter"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [63, 32]
topics: ["benchmarking", "cpp", "hardware-counters", "linux", "performance-regression"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-19T07:25:08Z"
lastCommitAt: "2026-12-25T10:53:44Z"
lastReleaseAt: "2026-12-24T08:51:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 53
maintainers: ["DzemalMemic"]
openGraphImageUrl: "https://opengraph.githubassets.com/f32c5e1d722a596d9448042916909ace4ab6767171d54cbc1af8b39be98d5067/DzemalMemic/cyclemeter"
---

# Cyclemeter

Cyclemeter measures CPU cycles, instructions and latency in named blocks of C++ code.
Use paired measurements to check whether a change made a block more expensive.

## Try the CSV parser demo

From this checkout, run one command on Linux with access to hardware performance counters, Bash,
Python 3, CMake 3.16+, a C++17 compiler and a build tool:

```sh
bash examples/parser_demo/run.sh
```

Both parsers produce the same checksum. The baseline scans the digits before
conversion. The candidate validates and converts each unsigned decimal field in
one pass with `std::from_chars`, requiring a successful conversion of the whole
field. The demo checks repeatability with A/A before comparing the baseline and
candidate in A/B. Open the printed
`comparison/report.html` path for the confidence intervals and verdict.
The live demo preserves the comparison exit codes: 0 for `OK`, 1 for
`REGRESSION`, 2 for `NOT COMPARABLE` or an execution error, and 3 for
`INCONCLUSIVE`.

[Download the recorded HTML report](https://github.com/DzemalMemic/cyclemeter/releases/download/v0.1.0/parser-demo.html)
or render it locally with Bash and Python 3:
