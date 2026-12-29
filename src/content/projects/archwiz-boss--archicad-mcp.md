---
repo: "Archwiz-boss/ARCHICAD_MCP"
name: "ARCHICAD_MCP"
description: "Archicad MCP workflows: domain SOPs, skills and tools on top of Tapir (AC25–29)"
originalDescription: "Archicad MCP workflows: domain SOPs, skills and tools on top of Tapir (AC25–29)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Archwiz-boss/ARCHICAD_MCP"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-21T05:48:48Z"
lastCommitAt: "2026-12-29T17:38:58Z"
lastReleaseAt: "2026-12-29T08:12:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["Archwiz-boss"]
openGraphImageUrl: "https://opengraph.githubassets.com/192033996427f57b4eeb0e18277d930f16a6877de81359a42cb8446021604dc8/Archwiz-boss/ARCHICAD_MCP"
---

# Archwiz Bridge

Archwiz Bridge is an open-source MCP server for Graphisoft® Archicad® software that lets AI carry out concrete architectural workflows inside Archicad. This project is the Archicad counterpart of [BIM_MCP_study](https://github.com/shuotao/REVIT_MCP_study). Like that project, it uses three layers, "domain SOP + skill + named tools," to hand architects' working methods over to AI for execution.

> **Status: 0.20.0, all batches complete, and some tools have passed hands-on testing on Archicad 28.** Batch 1 (6 workflows), batch 2 (15), and batch 3 plus evaluation items (20), together with the batch write gate and official API supplementary tools, are complete, for 75 tools in total. On Archicad 28 (Windows), 26 tools passed, 18 can run but their values have not been verified, and 31 need retesting. Write tools' apply step now takes only the port and the preview credential (`plan_token`) and no longer re-supplies settings. As a result, 17 apply tools and 10 preview tools are back to needing retest, and only offline tests exist for them now.
