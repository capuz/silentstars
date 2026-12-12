---
repo: "LINBIT/ansible-linstor-collection"
name: "ansible-linstor-collection"
description: "Ansible collection: linbit.linstor - Full LINSTOR stack: controller, satellite, client, and LINSTOR Gateway"
readmeQualityOk: true
url: "https://github.com/LINBIT/ansible-linstor-collection"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 7
forks: 0
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-05-21T17:34:19Z"
lastCommitAt: "2026-12-12T21:12:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 55
maintainers: ["ryan-ronnander", "Philipp-Reisner"]
openGraphImageUrl: "https://opengraph.githubassets.com/881d03d125c988a79a1d0795f8a37ebc834c5497abad1bc208ebac02716996be/LINBIT/ansible-linstor-collection"
---

# LINBIT LINSTOR Collection

The `linbit.linstor` Ansible collection for installing and configuring [LINSTOR®](https://linbit.com/linstor/).

## Requirements

- ansible-core 2.16 or newer
- [`python-linstor`](https://pypi.org/project/python-linstor/) 1.29.1 or newer

## Installation

Install directly from GitHub using `requirements.yml` until LINBIT publishes to Ansible Galaxy:

```yaml
# requirements.yml
collections:
  - name: linbit.common
    source: https://github.com/LINBIT/ansible-common-collection.git
    type: git
  - name: linbit.drbd
    source: https://github.com/LINBIT/ansible-drbd-collection.git
    type: git
  - name: linbit.drbd_reactor
    source: https://github.com/LINBIT/ansible-drbd_reactor-collection.git
    type: git
  - name: linbit.linstor
    source: https://github.com/LINBIT/ansible-linstor-collection.git
    type: git
```

```bash
ansible-galaxy collection install -r requirements.yml
```

To upgrade to the latest commits on the default branch:

```bash
ansible-galaxy collection install -r requirements.yml --upgrade
```
