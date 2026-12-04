---
repo: "Matdata-eu/tripletrail"
name: "tripletrail"
description: "RDF triple store with a special love for spatial. SPARQL 1.1/1.2 with GeoSPARQL 1.1, PostGIS ST_* and pgRouting pgr_* functions built in, a drop-in Apache Jena Fuseki replacement, SHACL and OWL 2 RL, OGC API Features and vector tiles. Built on Oxigraph, in Rust."
readmeQualityOk: true
url: "https://github.com/Matdata-eu/tripletrail"
homepage: "https://tripletrail.eu"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["database", "fuseki", "geosparql", "knowledge-graph", "linked-data", "ogc-api-features", "owl", "oxigraph", "pgrouting", "postgis"]
stars: 14
forks: 3
openIssues: 114
closedIssues: 296
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-11-18T13:23:47Z"
lastCommitAt: "2026-12-04T04:38:14Z"
lastReleaseAt: "2026-12-03T00:19:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 94
undervaluedScore: 56
maintainers: ["MathiasVDA", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/622189cea0ae35563f8ae6855bc74aa465cf10d38550b6583a834b3ce872b3cf/Matdata-eu/tripletrail"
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
