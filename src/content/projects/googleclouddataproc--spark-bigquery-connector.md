---
repo: "GoogleCloudDataproc/spark-bigquery-connector"
name: "spark-bigquery-connector"
description: "BigQuery data source for Apache Spark: Read data from BigQuery into DataFrames, write DataFrames into BigQuery tables."
readmeQualityOk: true
url: "https://github.com/GoogleCloudDataproc/spark-bigquery-connector"
language: "Java"
languages: ["Java"]
languagePcts: [99]
stars: 428
forks: 234
openIssues: 45
closedIssues: 571
watchers: 37
contributors: 81
recentReleases: 0
createdAt: "2019-02-26T22:20:05Z"
lastCommitAt: "2026-12-16T02:10:16Z"
lastReleaseAt: "2020-08-06T19:15:10Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 94
undervaluedScore: 39
maintainers: ["jphalip", "davidrabinowitz", "BoqianShi"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2a9e3704cd7631b311eb4ebf3b4353b6f9220ce80b0b8321e0e10def85a2fd7/GoogleCloudDataproc/spark-bigquery-connector"
---

# Apache Spark SQL connector for Google BigQuery

The connector supports reading [Google BigQuery](https://cloud.google.com/bigquery/) tables into Spark's DataFrames, and writing DataFrames back into BigQuery.
This is done by using the [Spark SQL Data Source API](https://spark.apache.org/docs/latest/sql-programming-guide.html#data-sources) to communicate with BigQuery.

## BigQuery Storage API
The [Storage API](https://cloud.google.com/bigquery/docs/reference/storage) streams data in parallel directly from BigQuery via gRPC without using Google Cloud Storage as an intermediary.

It has a number of advantages over using the previous export-based read flow that should generally lead to better read performance:

### Direct Streaming

It does not leave any temporary files in Google Cloud Storage. Rows are read directly from BigQuery servers using the Arrow or Avro wire formats.

### Filtering

The new API allows column and predicate filtering to only read the data you are interested in.
