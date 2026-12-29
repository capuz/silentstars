---
repo: "rudof-project/rudof"
name: "rudof"
description: "A semantic-less tool for the Semantic Web"
readmeQualityOk: true
url: "https://github.com/rudof-project/rudof"
homepage: "https://rudof-project.github.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 148
forks: 30
openIssues: 198
closedIssues: 415
watchers: 6
contributors: 19
recentReleases: 0
createdAt: "2023-02-23T08:09:24Z"
lastCommitAt: "2026-12-29T13:39:20Z"
lastReleaseAt: "2024-06-22T06:57:41Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "community_hub"]
healthScore: 93
undervaluedScore: 44
maintainers: ["labra", "feyst", "algarfer"]
openGraphImageUrl: "https://opengraph.githubassets.com/d667d175a4e82069b82043f6fabe4ccb517cf4a4a410d31f4cd813985fa30ad9/rudof-project/rudof"
discussionCount: 40
---

# rudof

rudof is a semantic-less tool for the Semantic Web. It validates and processes knowledge graphs: RDF data and property graphs, and the languages that describe their structure. rudof is written in Rust. You can use it in these forms:

- A command line tool, with an interactive shell.
- A Rust library.
- A Python package and a WebAssembly package.
- An MCP server for AI assistants.

## Features

- RDF and RDF 1.2 data in Turtle, N-Triples, N-Quads, TriG, N3, RDF/XML and JSON-LD: parse, convert, inspect and draw.
- Validation of RDF data with [ShEx](https://shex.io/) and [SHACL](https://www.w3.org/TR/shacl/), on local files or on SPARQL endpoints.
- Validation of property graphs with [PG-Schema](https://arxiv.org/abs/2211.10962).
- SPARQL queries on files and on remote endpoints such as Wikidata, and SPARQL service descriptions.
- Conversion between data modeling languages (between ShEx, SHACL, DCTAP and rdf-config) and from schemas to UML diagrams, HTML pages and SPARQL queries.
- [DCTAP](https://www.dublincore.org/specifications/dctap/) and [rdf-config](https://github.com/dbcls/rdf-config) data models.
- Comparison of schemas, also across languages, and of RDF graphs.
