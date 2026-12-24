---
repo: "tx7do/go-crud"
name: "go-crud"
description: "Generic Repository for Go unifying 13 storage engines (GORM, Ent, MongoDB, ClickHouse, Doris, Elasticsearch, OpenSearch, Qdrant, Milvus, Weaviate, Neo4j, InfluxDB, Cassandra) — protobuf paging/filter contracts (28 operators), Page/Offset/Token pagination, cross-engine vector search, row-level multi-tenancy, Redis cache-aside, audit logging."
originalDescription: "Generic Repository for Go unifying 13 storage engines (GORM, Ent, MongoDB, ClickHouse, Doris, Elasticsearch, OpenSearch, Qdrant, Milvus, Weaviate, Neo4j, InfluxDB, Cassandra) — protobuf paging/filter contracts (28 operators), Page/Offset/Token pagination, cross-engine vector search, row-level multi-tenancy, Redis cache-aside, audit logging."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tx7do/go-crud"
homepage: "https://www.gowind.cloud"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["cassandra", "clickhouse", "elasticsearch", "ent", "golang", "gorm", "influxdb", "mongodb", "crud", "doris"]
stars: 16
forks: 8
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-11-30T10:10:43Z"
lastCommitAt: "2026-12-24T12:36:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 67
maintainers: ["tx7do"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8bfc565b2482239758fff394ce087cd135ef959bde5c4dc9b6f1614d2bf692b/tx7do/go-crud"
---

---

## Project Highlights

- **Unified data access layer**: a single generic Repository interface covering 13 major data engines: GORM, Ent, MongoDB, ClickHouse, Apache Doris, Elasticsearch, OpenSearch, Qdrant, Milvus, Weaviate, Neo4j, InfluxDB, and Cassandra. It eliminates repetitive boilerplate.
- **Three pagination strategies**: Offset, Page, and Token modes, covering every scenario from traditional web pagination to infinite scrolling.
- **Structured filter engine**: 28 operators with multi-level nested AND/OR support. It accepts both JSON and Google AIP filter syntax, and parameterized queries prevent SQL injection.
- **Protocol Buffers contracts**: standardized pagination, filtering, and sorting protocols defined in Protobuf. They fit naturally into gRPC microservice architectures, where the interface doubles as documentation.
- **Redis cache layer**: built-in Cache-Aside pattern and SingleFlight protection against cache breakdown. Enable caching with one line of code and protect the backend database.
- **Audit logging**: a unified Auditor interface with Context injection, end-to-end operation tracing, and data change recording.
