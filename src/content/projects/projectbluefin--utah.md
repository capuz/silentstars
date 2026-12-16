---
repo: "projectbluefin/utah"
name: "utah"
description: "Bluefin built with Fedora Hummingbird technology"
readmeQualityOk: true
url: "https://github.com/projectbluefin/utah"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 29
forks: 29
openIssues: 21
closedIssues: 508
watchers: 1
contributors: 29
recentReleases: 0
createdAt: "2026-08-26T20:20:21Z"
lastCommitAt: "2026-12-16T00:53:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 53
maintainers: ["mergeraptor[bot]", "Danathar", "repires"]
openGraphImageUrl: "https://opengraph.githubassets.com/1734a430e1931a31ae4699b4f5290106b6ba7ff69b9d14d6b5438512791d4b13/projectbluefin/utah"
---

# Utahraptor

*gnome-setup install test passed for commit `98cf05bb1bf3`. [CI run](https://github.com/projectbluefin/utah/actions/runs/49667279237) also runs independent desktop tests that do not gate this record; every flavor installed, booted, switched and rolled back; [screenshots and provenance](https://github.com/projectbluefin/utah/tree/64ef99559fccbb42e2fa91cc23a0aa03f4e3471a).*

†Utahraptor ostrommaysi

Bluefin built on Fedora Hummingbird. The more ... civilized murder machine.

> Your day keeps getting worse. Why are there more.

**Experimental pre-alpha** — the image builds, boots, and installs end to
end in QEMU validation: the live medium boots, GNOME STF's gnome-setup
installs it by block copy into a LUKS2 disk, and every flavor's installed
system boots to gnome-initial-setup and a GNOME session, then switches and
rolls back with bootc (verified record: [verification](https://github.com/projectbluefin/utah/tree/verification)).
Testing container images and install media are available for hardware testing,
but nothing here is ready to run on a machine you care about yet. [Filing
issues](https://github.com/projectbluefin/utah/issues) is the whole point.
