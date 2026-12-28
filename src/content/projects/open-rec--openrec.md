---
repo: "open-rec/openrec"
name: "openrec"
description: "Open-source recommender system for items and users. Connect real-time feedback, retrieval and ranking through one API, from local Docker Compose to Kafka, Spark and Airflow."
readmeQualityOk: true
url: "https://github.com/open-rec/openrec"
homepage: "https://github.com/open-rec/openrec#quick-start"
language: "Python"
languages: ["Python"]
languagePcts: [69]
topics: ["apache-kafka", "apache-spark", "collaborative-filtering", "docker-compose", "information-retrieval", "java", "learning-to-rank", "machine-learning", "openrec", "python"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2022-11-05T08:49:05Z"
lastCommitAt: "2026-12-28T11:02:50Z"
lastReleaseAt: "2026-12-28T07:12:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 85
maintainers: ["xsank"]
openGraphImageUrl: "https://opengraph.githubassets.com/2356891408110bf72079c8fc82bcb7c68730f072a06af3bdd925734dc12bdc1a/open-rec/openrec"
discussionCount: 1
---

# OpenRec

OpenRec is an open-source recommender system for **items and users**. Start with a movie
recommendation on one machine. Send feedback, inspect the candidates each retrieval method
supplies, then use the same API with streaming features and trained ranking models in a cluster.

[Quick start](#quick-start) · [First request](#send-a-recommendation-request) · [Deployment modes](#deployment-modes) · [Benchmark](#benchmark) · [Evaluation](#evaluation) · [Autotest](#autotest) · [Architecture](https://github.com/open-rec/openrec/blob/HEAD/docs/architecture.md) · [Discussions](https://github.com/orgs/open-rec/discussions) · [简体中文](https://github.com/open-rec/.github/blob/master/profile/README.zh-CN.md)

## Quick start

Use a fresh directory on a Linux development machine with Git, Bash, Docker Compose v2,
JDK 21, Maven 3.9+, Python 3, curl and rsync. The demo runs on CPU. If you have several JDKs,
point `OPENREC_JAVA21_HOME` or `JAVA_HOME` at JDK 21.

```bash
git clone --branch v0.2.4 --depth 1 https://github.com/open-rec/openrec.git openrec-workspace/openrec
cd openrec-workspace/openrec
./scripts/release/checkout-components.sh
./standalone/start.sh
```
