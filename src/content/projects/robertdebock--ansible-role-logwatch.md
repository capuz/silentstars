---
repo: "robertdebock/ansible-role-logwatch"
name: "ansible-role-logwatch"
description: "Install and configure logwatch on your system."
readmeQualityOk: true
url: "https://github.com/robertdebock/ansible-role-logwatch"
homepage: "https://robertdebock.nl/"
language: "YAML"
languages: ["YAML", "Jinja"]
languagePcts: [51, 49]
topics: ["logwatch", "ansible", "molecule", "playbook", "monitoring"]
stars: 8
forks: 0
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2019-03-27T20:18:34Z"
lastCommitAt: "2026-12-18T14:40:49Z"
lastReleaseAt: "2019-11-12T07:09:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 54
undervaluedScore: 38
maintainers: ["robertdebock"]
openGraphImageUrl: "https://opengraph.githubassets.com/a47b8d2dac76c9093892397fd7a5dbe1eb5ebac003189bf15117fc5ff8814008/robertdebock/ansible-role-logwatch"
fundingLinks: ["GITHUB:https://github.com/robertdebock"]
---

# [Ansible role logwatch](#ansible-role-logwatch)

Install and configure logwatch on your system.

|GitHub|GitLab|Downloads|Version|
|------|------|---------|-------|
|[](https://github.com/robertdebock/ansible-role-logwatch/actions)|[](https://gitlab.com/robertdebock-iac/ansible-role-logwatch)|[](https://galaxy.ansible.com/robertdebock/logwatch)|[](https://github.com/robertdebock/ansible-role-logwatch/releases/)|

## [Example Playbook](#example-playbook)

This example is taken from [`molecule/default/converge.yml`](https://github.com/robertdebock/ansible-role-logwatch/blob/master/molecule/default/converge.yml) and is tested on each push, pull request and release.

```yaml
---
- name: Converge
  hosts: all
  become: true
  gather_facts: true

  roles:
    - role: robertdebock.logwatch
```

The machine needs to be prepared. In CI this is done using [`molecule/default/prepare.yml`](https://github.com/robertdebock/ansible-role-logwatch/blob/master/molecule/default/prepare.yml):
