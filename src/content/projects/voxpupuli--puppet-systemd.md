---
repo: "voxpupuli/puppet-systemd"
name: "puppet-systemd"
description: "Puppet module to manage systemd"
readmeQualityOk: true
url: "https://github.com/voxpupuli/puppet-systemd"
homepage: "https://forge.puppet.com/puppet/systemd"
language: "Ruby"
languages: ["Ruby", "Puppet"]
languagePcts: [51, 49]
topics: ["puppet", "hacktoberfest", "archlinux-puppet-module", "centos-puppet-module", "debian-puppet-module", "fedora-puppet-module", "gentoo-puppet-module", "linux-puppet-module", "oraclelinux-puppet-module", "redhat-puppet-module"]
stars: 62
forks: 168
openIssues: 7
closedIssues: 136
watchers: 47
contributors: 157
recentReleases: 0
createdAt: "2014-11-13T10:28:28Z"
lastCommitAt: "2026-12-15T23:36:30Z"
lastReleaseAt: "2025-11-25T15:45:09Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 96
undervaluedScore: 57
maintainers: ["jcpunk", "bastelfreak", "d1nuc0m"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/26582723/eef26980-9eb7-11eb-9787-e946b1bc184d"
fundingLinks: ["GITHUB:https://github.com/voxpupuli", "OPEN_COLLECTIVE:https://opencollective.com/vox-pupuli"]
---

# Systemd

---

## Table of Contents

- [Overview](#overview)
- [What this module manages](#what-this-module-manages)
- [Getting started](#getting-started)
- [The systemd class: tuning what is managed](#the-systemd-class--tuning-what-is-managed)
- [The defined types](#the-defined-types)
  - [Which resource do I use?](#which-resource-do-i-use)
  - [systemd::unit_file -- deploy a unit file](#systemd--unit_file---deploy-a-unit-file)
  - [systemd::manage_unit -- generate a unit from parameters](#systemd--manage_unit---generate-a-unit-from-parameters)
  - [systemd::dropin_file / systemd::manage_dropin -- extend a unit](#systemd--dropin_file--systemd--manage_dropin---extend-a-unit)
  - [Strongly-typed daemon config drop-ins](#strongly-typed-daemon-config-drop-ins)
  - [systemd::modules_load -- load kernel modules](#systemd--modules_load---load-kernel-modules)
  - [systemd::sysuser -- create system users](#systemd--sysuser---create-system-users)
  - [systemd::tmpfile -- manage tmpfiles.d entries](#systemd--tmpfile---manage-tmpfilesd-entries)
  - [systemd::timer / systemd::timer_wrapper -- schedule tasks](#systemd--timer--systemd--timer_wrapper---schedule-tasks)
  -…
