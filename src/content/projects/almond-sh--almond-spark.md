---
repo: "almond-sh/almond-spark"
name: "almond-spark"
description: "Run Apache Spark calculations from Almond"
readmeQualityOk: true
url: "https://github.com/almond-sh/almond-spark"
language: "Scala"
languages: ["Scala"]
languagePcts: [90]
topics: ["ammonite", "spark", "scala", "jupyter"]
stars: 118
forks: 19
openIssues: 4
closedIssues: 40
watchers: 5
contributors: 9
recentReleases: 0
createdAt: "2018-07-26T09:58:28Z"
lastCommitAt: "2026-12-09T17:14:39Z"
lastReleaseAt: "2019-07-24T14:07:32Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 94
undervaluedScore: 45
maintainers: ["alexarchambault", "scala-steward", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c1d5bdf67ca80881977991af44975006b182f448a5cd6e00d26932ff7544426/almond-sh/almond-spark"
---

# almond-spark

Run [Apache Spark](https://spark.apache.org/) interactively from [Almond](https://almond.sh) Jupyter notebooks — and from the [Almond fork of Ammonite](https://github.com/almond-sh/Ammonite) (which replaces the discontinued upstream `com-lihaoyi/Ammonite`).

*almond-spark* passes compiled notebook cell classes, dynamically loaded dependencies, and configuration to a `SparkSession`, and adds notebook-friendly features such as live stage progress bars, Spark UI links, HTML DataFrame tables, SQL cell magics, job cancellation on cell interrupt, and log streaming — letting you drive Spark just as you would from a [spark-shell](https://spark.apache.org/docs/latest/quick-start.html#interactive-analysis-with-the-spark-shell).

It is published as several modules under the `sh.almond` organization:
