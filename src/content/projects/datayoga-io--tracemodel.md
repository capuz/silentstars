---
repo: "datayoga-io/tracemodel"
name: "tracemodel"
description: "Traced, checked financial models in Python: every number has an address, a source and rules that check it."
readmeQualityOk: true
url: "https://github.com/datayoga-io/tracemodel"
homepage: "https://datayoga-io.github.io/tracemodel/"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["ai-agents", "data-quality", "financial-modeling", "python", "xbrl", "audit-trail", "data-lineage", "excel", "financial-model", "fintech"]
stars: 14
forks: 3
openIssues: 14
closedIssues: 6
watchers: 0
contributors: 6
recentReleases: 3
createdAt: "2026-10-11T18:45:32Z"
lastCommitAt: "2026-11-29T12:28:36Z"
lastReleaseAt: "2026-11-29T12:30:26Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 85
undervaluedScore: 51
maintainers: ["dyzalmane", "zalmane", "jay23606"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1414665017/c78db139-b0bd-4cdd-8f51-0ecf73eb19e7"
---

# tracemodel

tracemodel lets you build a financial model in Python in which every number has a fixed address,
a source you can open, and rules that check it. It also gives AI agents a fixed definition to fill: the agent
writes values, and the model keeps them consistent and checks them.

```bash
pip install pytracemodel     # Python 3.12 or later; add "[excel]" for model.to_excel
```

**In 30 seconds.** You declare the axes of the model (dimensions), what you measure (items), and enter the numbers
(values) with their source. A formula calculates the rest.
