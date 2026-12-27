---
repo: "open-source-modelling/Open_Source_Economic_Model"
name: "Open_Source_Economic_Model"
description: "Asset-liability model (ALM) in Python that projects the investments and liabilities of a life insurer or pension fund."
readmeQualityOk: true
url: "https://github.com/open-source-modelling/Open_Source_Economic_Model"
homepage: "https://qnityconsultants.com/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["actuarial", "modelling-tool", "python", "asset-liability", "insurance"]
stars: 35
forks: 16
openIssues: 10
closedIssues: 37
watchers: 3
contributors: 7
recentReleases: 0
createdAt: "2023-05-08T19:34:35Z"
lastCommitAt: "2026-12-27T12:46:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 62
maintainers: ["open-source-modelling", "claude", "Abhayindia"]
openGraphImageUrl: "https://opengraph.githubassets.com/68bfed31dddb443013c9200293a646b7fc51a65c942c908626269d109b4e8642/open-source-modelling/Open_Source_Economic_Model"
---

🐍 Open-Source Economic Model (OSEM) 🐍

OSEM is an open-source asset-liability model in Python for life insurers and pension funds. These companies collect premiums today and promise payments decades ahead, so they must manage their investments to honour those promises. OSEM uses agent-based modelling concepts to project, year by year:

- the value and performance of the investments
- the liabilities
- the effect of different trading strategies on the balance sheet

The project is still in development.

## Getting started

You need Python 3.10 or later. From the repository root:

```bash
pip install -e .
python -m osem.main   # or just: osem
```

The example runs the model six times, once without a scenario and once for each of its five [scenarios](#try-bad-market-years). This takes a few minutes. Then open these files in a browser:

- `Output/Report.html`: the results of the run without a scenario
- `Output/Scenario_Comparison.html`: a comparison of all six runs

The example in `Input/` is a fictional life insurer whose assets start at 107% of its liabilities:
