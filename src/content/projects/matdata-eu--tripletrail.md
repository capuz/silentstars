---
repo: "Matdata-eu/tripletrail"
name: "tripletrail"
description: "RDF triple store with a special love for spatial. SPARQL 1.1/1.2 with GeoSPARQL 1.1, PostGIS ST_* and pgRouting pgr_* functions built in, a drop-in Apache Jena Fuseki replacement, SHACL and OWL 2 RL, OGC API Features and vector tiles. Built on Oxigraph, in Rust."
readmeQualityOk: true
url: "https://github.com/Matdata-eu/tripletrail"
homepage: "https://tripletrail.eu"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["database", "fuseki", "geosparql", "knowledge-graph", "linked-data", "ogc-api-features", "owl", "oxigraph", "pgrouting", "postgis"]
stars: 12
forks: 3
openIssues: 122
closedIssues: 166
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-11-18T13:23:47Z"
lastCommitAt: "2026-11-30T15:18:25Z"
lastReleaseAt: "2026-11-29T21:39:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 91
undervaluedScore: 56
maintainers: ["MathiasVDA", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f5ceee1254a39a71ca7bf59a9e7795f5aa1558fba6c5e0214406ede9d1a1293/Matdata-eu/tripletrail"
---

# TripleTrail

TripleTrail is an RDF triple store for spatial networks such as railways, roads and utilities.
It answers SPARQL 1.1 and 1.2 with complete spatial and routing support, built in and fast:

- **GeoSPARQL 1.1** and the **PostGIS `ST_*`** function set, answered from a spatial index.
- **pgRouting's `pgr_*`** functions (shortest paths, isochrones, flows, vehicle routing and
  more) on any data model, plus routing with constraints, SHACL vehicle rules and contraction
  hierarchies.
- **A drop-in replacement for Apache Jena Fuseki**: the same URLs, admin API and Graph Store
  Protocol, with access control, backups, blue-green releases and a web UI.
- **Data in, data out**: query CSV, JSON, XML, Excel, HTML, Shapefile and more with SPARQL
  Anything queries (Facade-X) or R2RML/RML mappings; serve features as OGC API Features and
  vector tiles; read and write GeoParquet.
- **Validation and reasoning**: SHACL Core and SHACL-SPARQL, SHACL-AF rules, RDFS and OWL 2 RL
  entailment, kept up to date as data changes.

It is built on the [Oxigraph](https://github.com/oxigraph/oxigraph) crates, with its own
storage engine and query planner.
