---
repo: "Alfresco/alfresco-docker-installer"
name: "alfresco-docker-installer"
description: "Generator to build Docker Compose templates to deploy Alfresco Community"
readmeQualityOk: true
url: "https://github.com/Alfresco/alfresco-docker-installer"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [85]
topics: ["alfresco", "deployment", "docker", "docker-compose", "hacktoberfest"]
stars: 157
forks: 61
openIssues: 29
closedIssues: 158
watchers: 88
contributors: 15
recentReleases: 0
createdAt: "2019-07-09T07:50:00Z"
lastCommitAt: "2026-12-02T09:29:13Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 86
undervaluedScore: 27
maintainers: ["aborroy", "dependabot[bot]", "jeremie-lesage"]
openGraphImageUrl: "https://opengraph.githubassets.com/03d1456fdc6d3f056f75903dbff145a447c8f1d8b8e9016d414bbacc44c0c858/Alfresco/alfresco-docker-installer"
---

# generator-alfresco-docker-installer
> Alfresco Docker Installer

## Table of Contents

- [DISCLAIMER](#disclaimer)
- [Description](#description)
- [Quick Start](#quick-start)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running](#running)
- [Passing parameters from command line](#passing-parameters-from-command-line)
- [Deploying additional addons](#deploying-additional-addons)
- [Using Docker Compose](#using-docker-compose)
- [Docker Volumes](#docker-volumes)
- [Docker Images](#docker-images)
- [Service URLs](#service-urls)
- [Traefik Dashboard](#traefik-dashboard-acs-261-and-262-when-using-traefik-proxy)
- [Troubleshooting](#troubleshooting)
- [Security Best Practices](#security-best-practices)
- [Upgrading and Migration](#upgrading-and-migration)
- [Building](#building)

## Description

Since Alfresco Installer was discontinued from Alfresco 5.2, this project provides a command line installer for Alfresco Community 6.1, 6.2, 7.x, 23.x, 25.x, 26.1, 26.2 and 26.3 to be used in Docker Compose installations.

This project generates a Docker Compose template ready to be used including the following features:
