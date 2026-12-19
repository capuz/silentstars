---
repo: "hxh2002/Silent-Wing"
name: "Silent-Wing"
description: "Evaluate full-sequence detection error and measure how much uncertainty remains when only local observations are available."
readmeQualityOk: true
url: "https://github.com/hxh2002/Silent-Wing"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 105
forks: 10
openIssues: 0
closedIssues: 0
watchers: 9
contributors: 1
recentReleases: 0
createdAt: "2025-10-08T11:07:51Z"
lastCommitAt: "2026-12-19T16:45:34Z"
lastReleaseAt: "2025-10-08T12:38:24Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 21
maintainers: ["hxh2002"]
openGraphImageUrl: "https://opengraph.githubassets.com/b42fc2877935b58c63dce9ef1c767380b175ea6814bf3f16100f6ba65d95705e/hxh2002/Silent-Wing"
---

# Silent-Wing

**English** · [简体中文](https://github.com/hxh2002/Silent-Wing/blob/HEAD/README.zh-CN.md)

Evaluate how easily an observer can detect a signal across a sequence of time slots. Silent-Wing bounds the minimum sum of false alarm and miss probabilities. A higher score means the signal is harder to distinguish from background noise.

## Run an evaluation

Use Python 3.9+ in a virtual environment. From the repository root, run

```sh
python -m pip install .
silentwing evaluate examples/pass.json --brief --out pass.report.json
silentwing verify pass.report.json
```

```text
pass  finite=[0.992098, 1.000000]  target=0.99
```

The entire interval exceeds the target. An interval below the target gives `fail`. A boundary case or an overlap gives `inconclusive`.
