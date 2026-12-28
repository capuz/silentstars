---
repo: "ekalinin/gopuml"
name: "gopuml"
description: "PlantUML in Go: CLI, library, HTTP server and WebAssembly module. Same diagrams, same output, no JVM."
readmeQualityOk: true
url: "https://github.com/ekalinin/gopuml"
homepage: "https://ekalinin.github.io/gopuml/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["activity-diagram", "class-diagram", "cli", "component-diagram", "deployment-diagram", "diagrams-as-code", "golang", "golang-application", "golang-cli", "graphviz"]
stars: 5
forks: 1
openIssues: 21
closedIssues: 17
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-10-17T19:32:27Z"
lastCommitAt: "2026-12-28T14:28:21Z"
lastReleaseAt: "2026-12-18T13:14:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 89
undervaluedScore: 62
maintainers: ["ekalinin"]
openGraphImageUrl: "https://opengraph.githubassets.com/31f19df3a1dd5189731b57b2f1ba09335c294cf825ce57ba547e236a17460ca8/ekalinin/gopuml"
---

# gopuml

A Go reimplementation of [PlantUML](https://plantuml.com) v1.2026.9 (MIT
variant). It reads the same diagram language and produces the same SVG, PNG
and text output, and it works as:

- a command line that replaces `java -jar plantuml.jar`
- a Go library
- an HTTP server compatible with PlantUML's built-in server and the main
  plantuml-server routes
- a WebAssembly module for browsers and Node.js

No JVM and no Graphviz are needed: class, description (use case, component,
deployment), state, legacy activity, Chen EER, JSON, YAML and HCL diagrams are
laid out by [gogv](https://github.com/ekalinin/gogv), a Go implementation of
Graphviz `dot`.

A run of `make bench` on an Apple M3 Pro gives these times for the upstream
jar (`java -jar plantuml.jar`, with Graphviz `dot`), gopuml with the same
`dot`, and gopuml with gogv, its default. The
[comparison on the landing page](https://ekalinin.github.io/gopuml/#comparison)
has every diagram type and how the times are measured.
