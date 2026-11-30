---
repo: "awslabs/nx-neptune"
name: "nx-neptune"
description: "Graph analytics for your data lake, powered by Amazon Neptune Analytics"
readmeQualityOk: true
url: "https://github.com/awslabs/nx-neptune"
homepage: "https://awslabs.github.io/nx-neptune/"
language: "Python"
languages: ["Python"]
languagePcts: [68]
stars: 23
forks: 14
openIssues: 19
closedIssues: 15
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2025-08-06T16:19:35Z"
lastCommitAt: "2026-11-30T19:28:51Z"
lastReleaseAt: "2025-09-18T20:44:35Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 66
maintainers: ["andy-k-improving", "dependabot[bot]", "vezril"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c290db062cf4cb4753ef73333221cf49e370a3a3259956b5bac78000eee65b8/awslabs/nx-neptune"
---

---
# nx_neptune

📖 **[Documentation](https://awslabs.github.io/nx-neptune/)**

**nx-neptune** is a Python library that brings graph analytics to your data lake. Project your data from Amazon S3 Tables, S3 Vectors, Databricks, Snowflake, OpenSearch, and other sources into [Neptune Analytics](https://docs.aws.amazon.com/neptune-analytics/latest/userguide/what-is-neptune-analytics.html) for graph analysis — with results exported back to S3 or persisted as Iceberg tables.

### Graph Over Data Lake

Run graph algorithms on data that lives in your data lake — without moving it permanently into a graph database. nx-neptune projects your data into a Neptune Analytics graph using SQL queries (via Amazon Athena), so you can run graph algorithms, explore relationships with openCypher queries, and visualize connections that are invisible in tabular form. When you're done, export the results back to S3 or destroy the graph.

What previously required complex ETL pipelines to get data into a graph database is now a streamlined workflow: define your Athena query, give the module the right permissions, and it handles the projection for you.

**Supported data sources:**
