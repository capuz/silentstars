---
repo: "Stieges/bpmn-generator"
name: "bpmn-generator"
description: "Enterprise BPMN 2.0 Generator — JSON Logic-Core → ElkJS Layout → OMG-compliant XML + SVG"
readmeQualityOk: true
url: "https://github.com/Stieges/bpmn-generator"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["bpmn", "bpmn2", "diagram", "elkjs", "mcp", "process-modeling", "svg", "workflow", "xml"]
stars: 68
forks: 13
openIssues: 32
closedIssues: 23
watchers: 2
contributors: 3
recentReleases: 3
createdAt: "2026-03-23T09:41:24Z"
lastCommitAt: "2026-12-24T10:48:38Z"
lastReleaseAt: "2026-12-10T13:22:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 42
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/11bf8b1e96e0c7b950e6edd152cf04e0266845ce9f293a5eec9a397ba7aceb34/Stieges/bpmn-generator"
---

# BPMN Generator

BPMN 2.0 diagram generator — converts natural language process descriptions or structured JSON into OMG-compliant BPMN 2.0.2 XML files and SVG previews (ISO/IEC 19510:2013). Also generates DMN 1.3 decision models (opt-in, see [DMN Support](#dmn-support-opt-in)) and enumerates the scenarios a process admits (see [Scenario Enumeration](#scenario-enumeration-opt-in)).

### What's new in 4.0

4.0.0 is the first release since 3.6.0, after two release candidates. It adds views (`--view`, nine
ship), the model formats 2.0 and 2.1 (an actor catalogue, lanes formed from assignments, systems and
data), `node bpmn/migrate.js` from 1.x to 2.x, the responsibility matrix and data access table
(`--tables`), an optional `language` of a model for the naming rules, a PNG preview (`--png`), hints in
`validation.hints`, the diagram checks DI07–DI12 (added to DI01–DI06 from 3.6.0) and the net checks
NC01–NC06.
