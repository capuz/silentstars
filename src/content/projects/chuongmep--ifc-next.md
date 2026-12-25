---
repo: "chuongmep/ifc-next"
name: "ifc-next"
description: "Read, query, mesh, create and edit IFC models from any language, from the browser, or from an AI agent."
readmeQualityOk: true
url: "https://github.com/chuongmep/ifc-next"
homepage: "https://ifcnext.org"
language: "Rust"
languages: ["Rust", "HTML", "MDX"]
languagePcts: [31, 27, 22]
topics: ["ifc", "ifc-validation", "ifc-validator", "ifcopenshell"]
stars: 17
forks: 5
openIssues: 0
closedIssues: 22
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-08T06:33:05Z"
lastCommitAt: "2026-12-25T10:54:57Z"
lastReleaseAt: "2026-12-20T16:54:04Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 99
undervaluedScore: 60
maintainers: ["claude", "chuongmep"]
openGraphImageUrl: "https://opengraph.githubassets.com/974b89f1c825f350a1a060feea35d63bdc443488b7267e916ac877a5c12b3a68/chuongmep/ifc-next"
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
