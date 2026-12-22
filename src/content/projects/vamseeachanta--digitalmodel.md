---
repo: "vamseeachanta/digitalmodel"
name: "digitalmodel"
description: "Offshore asset lifecycle: ASCII data → strength, fatigue, FFS, hydrodynamics"
readmeQualityOk: true
url: "https://github.com/vamseeachanta/digitalmodel"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 21
forks: 5
openIssues: 670
closedIssues: 1466
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2023-01-18T04:44:49Z"
lastCommitAt: "2026-12-22T10:38:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 62
maintainers: ["vamseeachanta"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/590299785/f52a49d4-d202-49b5-88e0-fd4fe964ef1d"
---

# digitalmodel

digitalmodel is the engineering engine behind project reports, articles and
the public MCP tools on aceengineer.com. Its Python library supplies offshore,
subsea and marine calculations for a senior engineer's opinion and deliverables.

The [mission](https://github.com/vamseeachanta/digitalmodel/blob/HEAD/.claude/product/mission.md) is to deliver finished work that
engineers use, trust and pay for. Calculate and write in one pass. Show how the
result changes with the project, the code, the regulator and the engineering inputs.

For example, [rerun the anode study](#reproduce-the-cathodic-protection-edition-study)
to see how changing the code edition changes the anode count for the same pipeline.

**Dedicated to Mark Cerkovnik**, Chief Engineer, mentor and inspiration.

## CFD reruns

Use the study pin for resistance reruns. Otherwise the host resolves OpenFOAM at run time
and records the release and installation path per run, alongside hardware, mesh
and wall time. See the [CFD rerun rules](https://github.com/vamseeachanta/digitalmodel/blob/HEAD/scripts/cfd/README.md#cfd-rerun-rules)
for selection, overrides and verification.
