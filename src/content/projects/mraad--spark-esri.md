---
repo: "mraad/spark-esri"
name: "spark-esri"
description: "Repo to demonstrate the usage of Apache Spark within a Jupyter notebook within ArcGIS Pro"
readmeQualityOk: true
url: "https://github.com/mraad/spark-esri"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [77, 23]
stars: 31
forks: 14
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2020-07-31T13:15:15Z"
lastCommitAt: "2026-12-09T17:11:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 41
maintainers: ["mraad"]
openGraphImageUrl: "https://opengraph.githubassets.com/a288afbdd95651ab20f37f22356b60997d8651ac418fa1b11545fb5e9e683b6c/mraad/spark-esri"
---

# Spark Esri

Spark Esri runs [Apache Spark](https://spark.apache.org/) in a
[Jupyter notebook in ArcGIS Pro](https://pro.arcgis.com/en/pro-app/arcpy/get-started/pro-notebooks.htm).
It uses the Java runtime and the Spark that ship with ArcGIS Pro. You do not install Java.
You do not install a separate Spark cluster.

The repository has three parts:

- **`spark_esri`**: a Python package. It starts and stops a local Spark session in ArcGIS Pro.
- **`insert_cursor`**: a Python package. It writes a Spark DataFrame to an ArcGIS feature
  class, so you can show the result on a map.
- **Notebooks**: worked examples of spatial analysis with Spark. Examples are spatial binning,
  H3 hexagons, micro-paths, virtual gate crossings and taxi trip durations.

The repository also has an ArcGIS Python toolbox, `tools/ParquetToolbox.pyt`. It exports a
feature class to Parquet and imports Parquet to a feature class.

Current version: **0.14** (Dec 9, 2026).
