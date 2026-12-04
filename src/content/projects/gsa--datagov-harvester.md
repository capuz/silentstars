---
repo: "GSA/datagov-harvester"
name: "datagov-harvester"
description: "Main repo for Datagov Harvester 2.0. Contains the code for Flask API and Harvesting Logic"
readmeQualityOk: true
url: "https://github.com/GSA/datagov-harvester"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 38
forks: 29
openIssues: 7
closedIssues: 96
watchers: 7
contributors: 21
recentReleases: 0
createdAt: "2023-04-06T15:37:19Z"
lastCommitAt: "2026-12-04T18:56:44Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 98
undervaluedScore: 63
maintainers: ["Aguiardavidm", "jaredb96", "FuhuXia"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff7908fbb88a85b75dad482c76f60a8835e49f21a86e7f4ba6b1a5164eecf3fa/GSA/datagov-harvester"
---

# datagov-harvester

This repository holds the source code the Data.gov Harvester 2.0, which includes three applications applications:

- datagov-harvest-runner: This is a python application, chiefly composed of files in the `harvester` directory.

- datagov-harvest-admin: This is a Flask app which manages the configuration of harvest sources, organizations, and the creation of harvest jobs.

- datagov-harvest-proxy: This is an nginx app which owns the public route and proxies traffic to the internal Flask app route.

- datagov-harvest-validator: A minimal API (`validator_api/`) serving `/api/v1/validate`, which the admin app's `/validate/` page and external callers use. It shares the `dcatus_validation/` package with the harvest runner and needs no database or secrets.

There is further documentation in the [developer](https://github.com/GSA/datagov-harvester/blob/HEAD/docs/developer.md) quickstart.
