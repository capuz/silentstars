---
repo: "chuongmep/ifc-next"
name: "ifc-next"
description: "Read, query, mesh, create and edit IFC models from any language, from the browser, or from an AI agent."
readmeQualityOk: true
url: "https://github.com/chuongmep/ifc-next"
homepage: "https://ifcnext.org"
language: "HTML"
languages: ["HTML", "Rust"]
languagePcts: [39, 31]
topics: ["ifc", "ifc-validation", "ifc-validator", "ifcopenshell"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-08T06:33:05Z"
lastCommitAt: "2026-12-14T09:47:46Z"
lastReleaseAt: "2026-12-13T06:00:35Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 49
maintainers: ["chuongmep"]
openGraphImageUrl: "https://opengraph.githubassets.com/53cd4d37ca739de654133f429457be4d6d73ee4ed61caf9d3dfbcefd12c0d665/chuongmep/ifc-next"
---

# ifcnext

**Read, query, mesh, create and edit IFC models from any language, from the browser, or from an AI agent.**

[Install](#install) · [Quick start](#quick-start) · [SDKs](#sdks) · [Benchmark](#benchmark) · [Docs](#documentation)

ifcnext is an independent Rust implementation of an IFC toolkit (not affiliated with
[IfcOpenShell](https://github.com/IfcOpenShell/IfcOpenShell) and sharing no code with it). It
began as a question: how fast can an IFC library be if it maps the file instead of loading it, and
has its own small geometry kernel instead of OpenCASCADE? It turns out to be quite fast. You get a
single native library and a CLI. Everything else (the SDKs, the HTTP server, the MCP server, the
browser build) wraps that library.

What that gets you in practice:
