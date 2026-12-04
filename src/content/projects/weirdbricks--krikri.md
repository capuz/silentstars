---
repo: "weirdbricks/krikri"
name: "krikri"
description: "Fast Ansible-compatible automation in Crystal - no Python required"
readmeQualityOk: true
url: "https://github.com/weirdbricks/krikri"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [99]
stars: 12
forks: 1
openIssues: 2
closedIssues: 2327
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-01-31T21:55:35Z"
lastCommitAt: "2026-12-04T20:25:01Z"
lastReleaseAt: "2026-09-07T17:27:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 68
maintainers: ["weirdbricks", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d26c56dd51d738508f9dcae661e6de8a9b6031710b5c8bc89741c7178263c3e0/weirdbricks/krikri"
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
