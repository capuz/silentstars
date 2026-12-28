---
repo: "arangodb/kube-arangodb"
name: "kube-arangodb"
description: "ArangoDB Kubernetes Operator - Start ArangoDB on Kubernetes in 5min"
readmeQualityOk: true
url: "https://github.com/arangodb/kube-arangodb"
homepage: "https://arangodb.github.io/kube-arangodb/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["arangodb", "kubernetes", "k8s", "operator"]
stars: 238
forks: 75
openIssues: 73
closedIssues: 277
watchers: 32
contributors: 42
recentReleases: 0
createdAt: "2018-02-05T15:50:22Z"
lastCommitAt: "2026-12-28T13:34:26Z"
lastReleaseAt: "2018-11-06T10:47:00Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 94
undervaluedScore: 42
maintainers: ["ajanikow", "MarkusReadius", "Simran-B"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7f577ef4632642defc7fe82c81fd499debd0cd8cf8b7bf36a2778054d2984e5/arangodb/kube-arangodb"
---

# ArangoDB Kubernetes Operator

The ArangoDB Kubernetes Operator (`kube-arangodb`) is a set of operators
that you deploy in your Kubernetes cluster to:
- Manage deployments of the [ArangoDB database](https://arangodb.com/)
- Manage backups
- Configure ArangoDB Datacenter-to-Datacenter Replication

Each of these uses involves a different custom resource:
- Use an [ArangoDeployment](https://github.com/arangodb/kube-arangodb/blob/HEAD/docs/deployment-resource-reference.md) resource to create an ArangoDB database deployment.
- Use an [ArangoMember](https://github.com/arangodb/kube-arangodb/blob/HEAD/docs/api/ArangoMember.V1.md) resource to observe and adjust individual deployment members.
- Use an [ArangoBackup](https://github.com/arangodb/kube-arangodb/blob/HEAD/docs/backup-resource.md) and [ArangoBackupPolicy](https://github.com/arangodb/kube-arangodb/blob/HEAD/docs/backuppolicy-resource.md) resources to create ArangoDB backups.
