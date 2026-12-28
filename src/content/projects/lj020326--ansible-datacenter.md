---
repo: "lj020326/ansible-datacenter"
name: "ansible-datacenter"
description: "ansible roles and site.yml tags to setup/configure datacenter"
readmeQualityOk: true
url: "https://github.com/lj020326/ansible-datacenter"
language: "Jinja"
languages: ["Jinja", "Python"]
languagePcts: [40, 39]
topics: ["ansible", "ansible-docker", "ansible-linux", "ansible-molecule", "ansible-roles", "ansible-windows", "docker-compose", "docker-jenkins", "docker-stack", "jenkins"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-01-20T20:54:16Z"
lastCommitAt: "2026-12-28T14:41:28Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 65
undervaluedScore: 32
maintainers: ["lj020326"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d9726c190536cb4743576737db27b4d5ab5bf38975e6011bf68a5b8f4bc6935/lj020326/ansible-datacenter"
---

# Ansible Datacenter

## Table of Contents

* [Summary](#summary)
* [CI Status](#ci-status)
* [Testing](#testing)
* [Wiki](#wiki)
* [Repository architectural conventions](#repository-architectural-conventions)
* [Linux OS Platform Molecule Tests](#linux-os-platform-molecule-tests)
* [Ansible Developer Environment](#ansible-developer-environment)
* [Prerequisites](#prerequisites)
* [Running Ansible Site Plays](#running-ansible-site-plays)
* [Jenkins Ansible Jobs](#jenkins-ansible-jobs)
* [Image Build & Deployment Workflow](#image-build--deployment-workflow)
* [Inventory Configuration](#inventory-configuration)
* [Contributing & Support](#contributing--support)
* [️Identity & Maintainer](#identity-maintainer)
* [Documentation Links](#documentation-links)

---

## Summary

This repository provides a `site.yml` playbook to configure multi-OS datacenters (Ubuntu/CentOS/Debian).

* **Automation Architectures:** Collection of roles, playbooks, and modules.
* **Image Build Systems:** Integration with Packer and vSphere.
* **Lifecycle Management:** From OS hardening to application deployment and maintenance.

---
