---
repo: "cayetanomarmur/NFoil"
name: "NFoil"
description: "NFoil: a python JIT-accelerated subsonic airfoil solver based on mfoil/XFOIL"
readmeQualityOk: true
url: "https://github.com/cayetanomarmur/NFoil"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 54
forks: 7
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-02-27T15:54:12Z"
lastCommitAt: "2026-12-28T12:12:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 17
maintainers: ["cayetanomarmur"]
openGraphImageUrl: "https://opengraph.githubassets.com/b82cb052aab9a2e3f5b8214cac29dd42c7bb551ee7d301dfb4c95dd4c50524a8/cayetanomarmur/NFoil"
---

# NFoil

**Numba-accelerated viscous airfoil analysis in Python, from thin sections to thick wind-turbine blades.**

NFoil solves the flow around subsonic airfoils with the same approach as XFOIL: a panel method coupled with an integral boundary layer. It is a fork of [mfoil](https://websites.umich.edu/~kfid/codes.html#mfoil), by Krzysztof J. Fidkowski, with its own solver, compiled with Numba, and a graphical interface. The name stands for *Numba Foil*.

- **Fast**: a polar of 16 angles with 200 panels takes about 0.2 s, some 290 to 350 times less than mfoil, and the same as XFOIL or less.
- **Robust**: 468 of 468 cold starts converge on 18 airfoils, from 12 to 50 % thick, including blunt trailing edges.
- **For wind turbines**: optional model for thick sections, polars from −180° to 180°, and export to AeroDyn (OpenFAST).
