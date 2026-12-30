---
repo: "lw-xiong/pycalc-pro"
name: "pycalc-pro"
description: "High-performance Python math engine for AI — arithmetic, physics, unit conversion, sequences, safe AST evaluator."
readmeQualityOk: true
url: "https://github.com/lw-xiong/pycalc-pro"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "calculator", "cupy", "expression-evaluator", "llm-tools", "math", "math-engine", "numba", "numpy", "physics"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-10-30T11:23:31Z"
lastCommitAt: "2026-12-30T11:02:39Z"
lastReleaseAt: "2025-11-02T09:38:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 42
maintainers: ["lw-xiong"]
openGraphImageUrl: "https://opengraph.githubassets.com/83ede8089a73dcbd85baf1b700b41b18fc63f0369978b1ed882bb2db8f297f4a/lw-xiong/pycalc-pro"
discussionCount: 2
promoted: true
---

# PyCalc Pro

**Exact numeric coprocessor for small language models (0.5B–8B).** One tool call, exact rational
arithmetic instead of mental math, forgiving math syntax, typed errors the model can actually fix,
zero dependencies, ~30 ms import.

## Install

```bash
pip install git+https://github.com/lw-xiong/pycalc-pro.git   # 3.0.0 from main
```

> **PyPI note:** `pycalc-pro` on PyPI is still the broken `2.0.2` (`import pycalc_pro` fails); that
> code is frozen at tag `v2-legacy`. 3.0.0 is tagged `v3.0.0` with a trusted-publishing workflow,
> but the PyPI publisher entry for this repo has not been configured yet. Install from git until
> `pip install pycalc-pro` resolves to 3.0.0.
