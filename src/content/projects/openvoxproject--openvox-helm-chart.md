---
repo: "OpenVoxProject/openvox-helm-chart"
name: "openvox-helm-chart"
description: "clone of puppetlabs/puppetserver-helm-chart"
readmeQualityOk: true
url: "https://github.com/OpenVoxProject/openvox-helm-chart"
language: "Mustache"
languages: ["Mustache"]
languagePcts: [99]
topics: ["hacktoberfest"]
stars: 12
forks: 17
openIssues: 14
closedIssues: 13
watchers: 9
contributors: 55
recentReleases: 1
createdAt: "2024-10-18T01:00:23Z"
lastCommitAt: "2026-12-08T17:53:49Z"
lastReleaseAt: "2026-12-08T17:58:13Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 74
undervaluedScore: 67
maintainers: ["MirandaStreeter", "rwaffen", "anthonysomerset"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad7e4ff3c30cec246da215ca5ac4c05db64ccd4e1a28f19bfc805ccd8ebe6b3e/OpenVoxProject/openvox-helm-chart"
---

# HELM Chart for OpenVox Server

- [HELM Chart for OpenVox Server](#helm-chart-for-openvox-server)
  - [Introduction](#introduction)
  - [Prerequisites](#prerequisites)
    - [Code Repos](#code-repos)
    - [Load-Balancing OpenVox Server](#load-balancing-openvox-server)
    - [NGINX Ingress Controller Configuration](#nginx-ingress-controller-configuration)
  - [Migrating from Bare-Metal Puppet Infrastructure](#migrating-from-bare-metal-puppet-infrastructure)
    - [Auto-Signing Certificate Requests](#auto-signing-certificate-requests)
    - [Using Pre-Generated OpenVox Server Certificates](#using-pre-generated-openvox-server-certificates)
  - [Using Single CA](#using-single-ca)
  - [Horizontal Scaling](#horizontal-scaling)
    - [Multiple OpenVox Servers](#multiple-openvox-servers)
    - [Multiple OpenVox Compilers](#multiple-openvox-compilers)
    - [Multiple PostgreSQL Read Replicas](#multiple-postgresql-read-replicas)
  - [Deploy R10K as deployment](#deploy-r10k-as-deployment)
  - [Deploy OpenVox deployment (master \& compilers) as non root](#deploy-openvox-deployment-master--compilers-as-non-root)
  - [Backups](#backups)
  - [Chart Components](#chart-components)
  -…
