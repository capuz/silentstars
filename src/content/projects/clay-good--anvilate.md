---
repo: "clay-good/anvilate"
name: "anvilate"
description: "Anvilate is an open-source, local-first design agent for mechanical engineers. Describe a part in plain English and receive a physics-validated, parametric STEP or DXF file that drops straight into CATIA, SolidWorks, NX, or AutoCAD, alongside the editable Python source code."
readmeQualityOk: true
url: "https://github.com/clay-good/anvilate"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-design-agent", "automated-validation", "build123d", "calculix", "dfm", "dxf", "fea", "generative-design", "gmsh", "industrial-engineering"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-08T20:36:11Z"
lastCommitAt: "2026-12-12T21:30:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 50
maintainers: ["clay-good", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ed9013a98947e54b3e4e6fe8470eb58ab03cedbffbda3cc7ebca96b4aaa8826/clay-good/anvilate"
---

# Anvilate

*anvil + validate* — describe a mechanical part, get back a physics-validated pass/fail where **every check cites the code it came from**.

Anvilate runs the engineering checks you'd otherwise do by hand in a spreadsheet — bending, deflection, buckling, resonance, bolted and welded connections, pressure, tolerance stack-ups — and rolls them into one scorecard that **won't hand you a silent green**. A check it could not run says so; it never counts as a pass. Local-first and open source: no cloud, no LLM, no account.

> **Status: pre-alpha (v0.0.1).** The analytical screening core, the command line, the MCP server, and a [catalog of drawable parts](https://github.com/clay-good/anvilate/blob/HEAD/docs/parts-catalog.md) with [combinations](https://github.com/clay-good/anvilate/blob/HEAD/docs/combinations.md) of them (STEP, DXF, 3MF) work today. Plain-English requests work through your own MCP agent, which writes the spec. The wider geometry catalog, FEA, and semantic PMI described under [Where this is going](#where-this-is-going) are still being built.

## How to use it

Three steps. You talk to your own AI agent; the agent calls Anvilate.

**1. Install** (Python 3.11+)
