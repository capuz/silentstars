---
repo: "opendatahub-io/odh-gitops"
name: "odh-gitops"
description: "Gitops repository for ODH and RHOAI"
readmeQualityOk: true
url: "https://github.com/opendatahub-io/odh-gitops"
language: "Shell"
languages: ["Shell", "Go Template"]
languagePcts: [49, 45]
stars: 14
forks: 53
openIssues: 5
closedIssues: 1
watchers: 1
contributors: 93
recentReleases: 0
createdAt: "2025-12-01T11:42:35Z"
lastCommitAt: "2026-12-18T09:58:03Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 79
undervaluedScore: 69
maintainers: ["hexfusion", "red-hat-konflux[bot]", "grdryn"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab4523ba3755ac8231b13fd4783ebb6fe87834e4ce1b0337fd265fe70894814a/opendatahub-io/odh-gitops"
---

# OpenDataHub - GitOps Repository

This repository provides a GitOps-based approach to deploying and managing OpenDataHub and its dependencies using Kustomize. It serves as a standardized, repeatable, and automated way to configure the complete OpenDataHub stack.

## Table of Contents

- [OpenDataHub - GitOps Repository](#opendatahub---gitops-repository)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
    - [How the Structure Works](#how-the-structure-works)
    - [Dependencies](#dependencies)
      - [Operator Configuration Requirements](#operator-configuration-requirements)
        - [Red Hat Connectivity Link operator](#red-hat-connectivity-link-operator)
          - [Stage 1: Deploy base configuration](#stage-1-deploy-base-configuration)
          - [Stage 2: Enable TLS](#stage-2-enable-tls)
        - [MariaDB Operator](#mariadb-operator)
          - [Installation steps:](#installation-steps)
      - [Adding New Dependencies](#adding-new-dependencies)
  - [Quick Start](#quick-start)
    - [Prerequisites](#prerequisites)
  - [Installation Methods](#installation-methods)
    - [Installation instructions](#installation-instructions)
    -…
