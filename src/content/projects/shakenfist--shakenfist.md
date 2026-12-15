---
repo: "shakenfist/shakenfist"
name: "shakenfist"
description: "Old man shakes fist at cloud"
readmeQualityOk: true
url: "https://github.com/shakenfist/shakenfist"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 35
forks: 13
openIssues: 83
closedIssues: 1562
watchers: 2
contributors: 13
recentReleases: 1
createdAt: "2019-12-26T03:03:21Z"
lastCommitAt: "2026-12-15T23:37:51Z"
lastReleaseAt: "2026-12-08T22:15:32Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 63
maintainers: ["mikalstill", "shakenfist-bot", "sfconductor"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d801471172ff73ec9593df7f45a3b8e33ac4ee09f076957f66272800d9315b8/shakenfist/shakenfist"
---

# Shaken Fist: Opinionated to the point of being impolite

**Documentation:** https://shakenfist.com/
**Source Code:** https://github.com/shakenfist/shakenfist

## Deployment

Shaken Fist is deployed with the `shakenfist.shakenfist` Ansible collection
(which lives in [`shakenfist/deploy/collection/`](https://github.com/shakenfist/shakenfist/tree/develop/shakenfist/deploy/collection)
in this repository and is published to Ansible Galaxy). You write an inventory
describing your machines, set a handful of variables, and run a playbook.
Ready-to-use examples ship in [`examples/`](https://github.com/shakenfist/shakenfist/tree/develop/examples) —
`examples/single-node/` is the recommended quickstart. See
[`docs/operator_guide/installation.md`](https://github.com/shakenfist/shakenfist/blob/develop/docs/operator_guide/installation.md)
for the full walkthrough.
