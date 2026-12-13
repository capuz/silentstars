---
repo: "jscott3201/open-control-engine"
name: "open-control-engine"
description: "Embeddable, deterministic Rust control engine that natively executes OBC/LBL CDL for smart-building control sequences."
readmeQualityOk: true
url: "https://github.com/jscott3201/open-control-engine"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["ashrae", "building-automation", "cdl", "control-engine", "control-systems", "embeddable", "hvac", "modelica", "rust", "smart-buildings"]
stars: 9
forks: 3
openIssues: 97
closedIssues: 321
watchers: 2
contributors: 4
recentReleases: 9
createdAt: "2026-06-15T18:33:19Z"
lastCommitAt: "2026-12-13T17:31:33Z"
lastReleaseAt: "2026-12-13T08:49:13Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 95
undervaluedScore: 58
maintainers: ["jscott3201"]
openGraphImageUrl: "https://opengraph.githubassets.com/44462a1af84466d7346054b920518d4165fc45ec7d47cf9fd9fdb2a26cf912e4/jscott3201/open-control-engine"
---

# Open Control Engine

**Open Control Engine runs building control sequences written in the
[Control Description Language (CDL)](https://obc.lbl.gov/specification/cdl.html) as a Rust library
you embed in your own application.**

CDL is the block-diagram language for HVAC control sequences defined by the OpenBuildingControl
(OBC) project and published as ANSI/ASHRAE Standard 231-2026; sequences travel between tools as
CXF, its JSON-LD exchange format. You hand the engine a CXF document. It validates the sequence,
compiles it into a fixed schedule, and computes the outputs one frame at a time from the inputs
your application supplies.
