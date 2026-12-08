---
repo: "weirdbricks/krikri"
name: "krikri"
description: "Fast Ansible-compatible automation in Crystal - no Python required"
readmeQualityOk: true
url: "https://github.com/weirdbricks/krikri"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [99]
topics: ["ansible", "ansible-alternative", "ansible-lint", "ansible-playbook", "automation", "configuration-management", "crystal", "devops", "infrastructure-as-code", "jinja2"]
stars: 12
forks: 1
openIssues: 8
closedIssues: 2443
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-31T21:55:35Z"
lastCommitAt: "2026-12-08T13:46:18Z"
lastReleaseAt: "2026-09-07T17:27:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 63
maintainers: ["weirdbricks", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ecae484a4d79c7c39867aa5c35a8827e0c1eaffade0da6e434f15de376f7762b/weirdbricks/krikri"
---

# krikri - Ansible-Compatible Automation Tool

**A single-binary automation tool that runs Ansible playbooks - written in Crystal**

---

## 📋 What is krikri?

krikri parses and runs **standard Ansible playbook YAML directly** -
the same syntax you already write, unmodified. There's no Python, no
`ansible-core`, no `pip`, and no collections install required, on either
the controller or the target - it's one compiled binary
(`krikri-playbook`) plus a directory of small compiled module binaries.
It never needs, reads or depends on an Ansible installation: module-name
resolution, collection-releases gating and the deprecation text it
counterfeits all come from krikri's own baked tables (captured at build
time from the pinned ansible-core release and a pinned collection set),
so the same playbook behaves identically on a controller with ansible-core
and collections installed and on one that has never seen them. A role's or
playbook's own `library/*.py` Python modules still run, through the
target's `python3`, imports and all; no collection module is ever run in
place of a native plugin.
