---
repo: "brumi1024/homelab-infra"
name: "homelab-infra"
description: "Komodo deployment for homelab"
readmeQualityOk: true
url: "https://github.com/brumi1024/homelab-infra"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [62, 29]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-03-03T09:23:33Z"
lastCommitAt: "2026-12-26T10:31:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 64
maintainers: ["brumi1024", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf391467957bd93920a55834e6bc77f4ebceae26f015a45aead550cc652bf73a/brumi1024/homelab-infra"
---

# Homelab Infrastructure

Ansible automation for a Komodo-based homelab, driven from one repository.

It installs Docker, Komodo Core and Periphery, applies host security and reliability baselines, and wires up GitOps resource syncs.

**The one rule:** every target that changes a live host defaults to `--check --diff`.
Nothing is mutated unless you add `APPLY=1`.

## Before you start

On the control machine you need:

- Python 3.12 or newer, with `venv`
- GNU Make, Git, and an OpenSSH client that includes `ssh-keyscan`
- The 1Password CLI
- Name resolution and SSH access to every host in your inventory

Ansible itself is pinned and installed into `.venv` by `make setup`, so you do not install it yourself.
Every Make target uses that environment.

## Quick start

```bash
make setup          # .venv, Ansible collections and roles, and hosts.yml if missing
```

Then edit `ansible/inventory/hosts.yml` with your hosts.
That file is gitignored, so it is also where a fork puts its own values instead of editing `group_vars/all.yml`.
Add a `vars` mapping beside `children` under the existing `all` key:
