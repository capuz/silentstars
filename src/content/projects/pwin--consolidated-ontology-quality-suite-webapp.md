---
repo: "pwin/consolidated-ontology-quality-suite-webapp"
name: "consolidated-ontology-quality-suite-webapp"
description: "A Code extension for developing ontologies ... and a lot more besides"
readmeQualityOk: true
url: "https://github.com/pwin/consolidated-ontology-quality-suite-webapp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 10
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-31T13:50:15Z"
lastCommitAt: "2026-12-29T22:51:18Z"
lastReleaseAt: "2026-08-06T09:23:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 42
maintainers: ["pwin"]
openGraphImageUrl: "https://opengraph.githubassets.com/41d73832dd75770e9a5c0dfd002678079744b0a98fe7ef915b20a89e5904f035/pwin/consolidated-ontology-quality-suite-webapp"
---

# Ontology Development Suite

A VS Code extension for creating ontologies (with `owl:imports`) and building
TARQL-style CSV → RDF data graphs, with live diagnostics, a local
SPARQL/SHACL/OWL2-RL checks engine, and DL-expressivity/OWL2-profile
metrics — all running in-process via WASM/JS, no Python or Java required
for the core workflow. Reads, writes, and converts between Turtle, TriG,
N-Triples, N-Quads, RDF/XML, and OWL Manchester Syntax (including real
class expressions — `and`/`or`/`not`/`some`/`only`/cardinality
restrictions — not just atomic declarations; see [Serializations](#serializations)).

It grew out of two sibling projects: `consolidated_ontology_suite`
(a mature Python CLI with a 61-check registry, reasoning, docgen, and the
real `oxi-gen` triplifier) and `turtle-editor-viewer`
(a browser-based Turtle/SPARQL editor). This extension reuses the check
registry's *data* (`registry.json` + `sparql/*.rq` + `shapes/*.ttl` —
copied into `resources/checks-registry/`) directly, evaluated by
in-process engines instead of a Python subprocess, and treats the Python
CLI as an optional deep-validation fallback rather than a hard dependency.
