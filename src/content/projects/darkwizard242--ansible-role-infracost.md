---
repo: "darkwizard242/ansible-role-infracost"
name: "ansible-role-infracost"
description: "Ansible role for 'infracost'. Available on Ansible Galaxy."
readmeQualityOk: true
url: "https://github.com/darkwizard242/ansible-role-infracost"
homepage: "https://galaxy.ansible.com/darkwizard242/infracost"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ansible", "ansible-galaxy", "ansible-role", "billing", "infracost", "infrastructure-as-code", "linux", "system"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-06-07T16:28:57Z"
lastCommitAt: "2026-12-04T20:28:44Z"
lastReleaseAt: "2022-09-02T13:35:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 49
maintainers: ["darkwizard242"]
openGraphImageUrl: "https://opengraph.githubassets.com/86326997931ad1a580da7392652f44a4a02fb2e08c2ade6f86564b7d2cd2556c/darkwizard242/ansible-role-infracost"
---

# Ansible Role: infracost

Role to install (_by default_) [infracost](https://www.infracost.io) on **Debian/Ubuntu** and **EL** systems. **infracost** shows cloud cost estimates for [Terraform](https://www.terraform.io/).

## Requirements

None.

## Role Variables

Available variables are listed below (located in `defaults/main.yml`):

### Variables list:

```yaml
infracost_app: infracost
infracost_version: 0.10.54
infracost_os: "{{ ansible_system | lower }}"
infracost_architecture_map:
  amd64: amd64
  arm: arm64
  x86_64: amd64
  armv6l: armv6
  armv7l: armv7
  aarch64: arm64
  32-bit: "386"
  64-bit: amd64
infracost_dl_url: https://github.com/{{ infracost_app }}/{{ infracost_app }}/releases/download/v{{ infracost_version }}/{{ infracost_app }}-{{ infracost_os }}-{{ infracost_architecture_map[ansible_architecture] }}.tar.gz
infracost_bin_path: /usr/local/bin
infracost_file_owner: root
infracost_file_group: root
infracost_file_permission_mode: '0755'
```
