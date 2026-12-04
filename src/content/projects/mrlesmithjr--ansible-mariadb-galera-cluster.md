---
repo: "mrlesmithjr/ansible-mariadb-galera-cluster"
name: "ansible-mariadb-galera-cluster"
description: "Ansible role to deploy and manage MariaDB Galera Cluster for high availability"
readmeQualityOk: true
url: "https://github.com/mrlesmithjr/ansible-mariadb-galera-cluster"
language: "Jinja"
languages: ["Jinja", "Python"]
languagePcts: [62, 38]
topics: ["mariadb-galera-cluster", "ansible", "ansible-roles", "ubuntu", "debian", "redhat", "centos", "hacktoberfest"]
stars: 143
forks: 133
openIssues: 2
closedIssues: 96
watchers: 6
contributors: 34
recentReleases: 0
createdAt: "2015-08-04T19:35:20Z"
lastCommitAt: "2026-12-04T19:56:04Z"
lastReleaseAt: "2024-02-22T13:59:58Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 98
undervaluedScore: 31
maintainers: ["mrlesmithjr"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a967094f45b941eebb39d249487d8228eb891d0174f77a2b6621f94b740b4a6/mrlesmithjr/ansible-mariadb-galera-cluster"
fundingLinks: ["GITHUB:https://github.com/mrlesmithjr"]
---

# ansible-mariadb-galera-cluster

An [Ansible](https://www.ansible.com) role to deploy and manage a [MariaDB Galera Cluster](https://mariadb.com/kb/en/what-is-mariadb-galera-cluster/) for high-availability MySQL.

## Ansible Galaxy

```bash
ansible-galaxy install mrlesmithjr.mariadb_galera_cluster
```

## Features

- Automatic cluster bootstrap and node joining
- TLS encryption for MySQL client, WSREP, and SST connections
- Multiple SST methods: `rsync`, `mariabackup`
- InnoDB tuning with automatic memory calculations
- Slow query logging and email notifications for cluster events
- Database and user management via variables

## Supported Platforms

| Platform | Versions |
|----------|----------|
| Ubuntu | 22.04, 24.04 |
| Debian | 12, 13 (13 needs `mariadb_version: "11.8"`; MariaDB 12.x is not supported yet) |
| Rocky Linux / RHEL | 8, 9, 10 |
| Fedora | 39+ |

## Requirements

### Ansible Collections

```bash
ansible-galaxy collection install ansible.mysql
```

### Minimum Ansible Version

Ansible 9.1+
