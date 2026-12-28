---
repo: "PREDICT-EPFL/scaly"
name: "scaly"
description: "Make your optimal control problems scale"
readmeQualityOk: true
url: "https://github.com/PREDICT-EPFL/scaly"
homepage: "https://predict-epfl.github.io/scaly/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 8
forks: 0
openIssues: 92
closedIssues: 300
watchers: 0
contributors: 5
recentReleases: 6
createdAt: "2026-05-19T11:20:27Z"
lastCommitAt: "2026-12-28T15:12:53Z"
lastReleaseAt: "2026-10-30T11:08:57Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 94
undervaluedScore: 65
maintainers: ["tudoroancea", "Goncatoma10"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9ff9163d55784316ee27b91d045f366475a1abede3bd1c03dccd911b224e741/PREDICT-EPFL/scaly"
---

Scaly is a modelling and code-generation library for optimal control. You
describe dynamics, costs and constraints once, and use the same description from
prototyping in Python to deployment using generated C code.

```python
from typing import Annotated

import numpy as np
import scaly as sc

N = 20

type States = Annotated[sc.MatrixXd, (N + 1, 2)]
type Controls = Annotated[sc.MatrixXd, (N, 1)]

@sc.function
def defect(x: sc.Vector2d, u: sc.Vector1d, xnext: sc.Vector2d):
    return x + 0.1 * sc.concat([x[1:], u]) - xnext

@sc.problem
def multiple_shooting(trajectory: sc.Tup[States, Controls], x0: sc.Vector2d):
    xs, us = trajectory
    defects = sc.vmap(defect, N)(xs[:-1], us, xs[1:]).ravel()
    return sc.ProblemSpec(minimize=sc.sumsqr(xs) + 0.1 * sc.sumsqr(us), eq=(xs[0] - x0, defects))

solve = sc.solver(multiple_shooting, "ipopt")
(xs_opt, us_opt), *_ = solve(np.array([1.0, 0.0]))
```

Behind the scenes, scaly traces the costs, constraints and their derivatives,
generates and compiles on the fly C code to call them within the solver. You can
also generate the same C code in a specific directory so you can embed it into
an external application, either from Python:
