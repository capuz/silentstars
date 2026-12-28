---
repo: "YanivZalach/IceGraph"
name: "IceGraph"
description: "Interactive Apache Iceberg debugger for exploring production tables and tracing metadata evolution through AI and real time graph visualization."
readmeQualityOk: true
url: "https://github.com/YanivZalach/IceGraph"
homepage: "https://yanivzalach.github.io/IceGraph-Site/"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [57, 32]
topics: ["iceberg", "python", "python3", "spark", "spark-connect", "spark-sql", "visualization", "iceberg-visualization", "graph", "react"]
stars: 27
forks: 9
openIssues: 7
closedIssues: 58
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2026-02-21T16:45:12Z"
lastCommitAt: "2026-12-28T12:13:53Z"
lastReleaseAt: "2026-03-29T20:38:11Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 59
maintainers: ["YanivZalach", "Razberrry"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1163448167/61418f4d-697e-47db-8aa0-721ce78c29f7"
---

# <p align="center">IceGraph</p>

**IceGraph** is an interactive Apache Iceberg debugging and visualization platform that provides a hierarchical, graph-based view of Iceberg metadata. It maps the DNA of your production tables - helping engineers debug complex table states, trace metadata evolution, and understand Iceberg internals visually.

Product page: [https://yanivzalach.github.io/IceGraph-Site/](https://yanivzalach.github.io/IceGraph-Site/)

Look at Live Demo! [https://yanivzalach.github.io/IceGraph/](https://yanivzalach.github.io/IceGraph/)

> **Opinionated Design**: IceGraph targets exactly three backends: a **Spark Connect** server, a **DuckDB** server (Quack protocol), or a **PyIceberg** catalog read from the machine IceGraph runs on. Spark Connect and DuckDB own the catalogs and storage credentials, so IceGraph needs only one connection URL. PyIceberg needs the catalog settings in IceGraph's environment.

> **Iceberg Format Versions**: IceGraph supports Iceberg format versions 1, 2, and 3.
