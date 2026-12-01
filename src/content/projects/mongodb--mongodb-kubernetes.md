---
repo: "mongodb/mongodb-kubernetes"
name: "mongodb-kubernetes"
description: "MongoDB Controllers for Kubernetes translate the human knowledge of creating a MongoDB instance into a scalable, repeatable, and standardized method."
readmeQualityOk: true
url: "https://github.com/mongodb/mongodb-kubernetes"
homepage: "https://www.mongodb.com/docs/kubernetes/current/"
language: "Go"
languages: ["Go", "Python"]
languagePcts: [57, 34]
stars: 240
forks: 76
openIssues: 30
closedIssues: 16
watchers: 6
contributors: 44
recentReleases: 0
createdAt: "2025-03-19T20:24:21Z"
lastCommitAt: "2026-12-01T10:58:47Z"
lastReleaseAt: "2026-02-10T16:41:48Z"
status: "thriving"
tags: []
healthScore: 85
undervaluedScore: 39
maintainers: ["nammn", "MaciejKaras", "josvazg"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e63fdae191d4203087a016bdd0e0e8ceff379f47bb339f08e09764fb153c9b3/mongodb/mongodb-kubernetes"
---

# Mongodb Controllers for Kubernetes (MCK)

## What is MCK
Mongodb Controllers for Kubernetes (MCK) is a Kubernetes operator that enables users to run MongoDB in Kubernetes.

It supports both MongoDB Community and MongoDB Enterprise Advanced.

For **MongoDB Enterprise Advanced**, it supports:
* Manages MongoDB Enterprise Advanced deployments in Kubernetes.
* Integrates with MongoDB Ops Manager or Cloud Manager for advanced monitoring, backups, and automation.
* Supports all MongoDB topologies: replica sets, standalone, and sharded clusters.
  For a full list of capabilities, see the [official documentation](https://www.mongodb.com/docs/kubernetes/current/).

For **MongoDB Community**, it supports:
* Manages MongoDB Community Server [replica sets](https://www.mongodb.com/docs/manual/replication/)
* No integration with Ops Manager or Cloud Manager
* Create & manage database users, leveraging [SCRAM authentication](https://www.mongodb.com/docs/manual/core/security-scram/)
* Create & manage custom roles
* Integrate [with Prometheus](https://github.com/mongodb/mongodb-kubernetes/blob/master/docs/mongodbcommunity/prometheus/README.md)
