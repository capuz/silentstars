---
repo: "project-angos/angos"
name: "angos"
description: "An OCI-compliant and Docker-compatible container registry."
readmeQualityOk: true
url: "https://github.com/project-angos/angos"
homepage: "https://angos.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["container-registry", "rust", "container", "containers", "oci", "oci-distribution", "registry", "distribution", "docker"]
stars: 91
forks: 10
openIssues: 2
closedIssues: 20
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2024-10-22T16:38:07Z"
lastCommitAt: "2026-12-19T09:28:17Z"
lastReleaseAt: "2026-04-03T17:12:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 50
maintainers: ["PhilippeChepy", "angos-renovate[bot]", "qjoly"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4043f5a2141f6193acf848e554cb5bbf91b596de9c970cdc8bf15aefb097061/project-angos/angos"
---

# Angos

A container registry that's simple to run and a pleasure to use.

**[Website](https://project-angos.github.io/angos/)** · **[Documentation](https://github.com/project-angos/angos/blob/HEAD/doc/)** · **[Quick Start](https://github.com/project-angos/angos/blob/HEAD/doc/tutorials/quickstart.md)**

Angos is an OCI registry you configure in one file and run without a database. Its web UI shows
what is inside every image, layer by layer, with scan reports and pull history alongside.

the layer below, a vulnerability report, and pull history.</sub>

## Little to look after

There is no database or lock service to run beside Angos. Everything it knows lives in the storage
that holds your images, a directory or an S3 bucket.
