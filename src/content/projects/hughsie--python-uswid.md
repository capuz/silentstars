---
repo: "hughsie/python-uswid"
name: "python-uswid"
description: "A tiny tool for embedding CoSWID tags in EFI binaries"
readmeQualityOk: true
url: "https://github.com/hughsie/python-uswid"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 26
forks: 14
openIssues: 0
closedIssues: 12
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2021-10-12T11:06:14Z"
lastCommitAt: "2026-12-14T09:41:41Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 91
undervaluedScore: 67
maintainers: ["hughsie", "christine-phan", "houdini91"]
openGraphImageUrl: "https://opengraph.githubassets.com/84723960c1be778fdcf97baacb4504e916aa529424b27759a626741bd6d880d9/hughsie/python-uswid"
---

python-uswid
------------

# Introduction

A Software Bill of Materials (SBOM) is a manifest of what components are included inside your software.
It helps vendors and consumers keep track of software components for better software supply chain security.

When building or creating a SBOM there are lots of formats to choose from:

- [SWID](https://csrc.nist.gov/Projects/Software-Identification-SWID/guidelines)
- [coSWID](https://datatracker.ietf.org/doc/rfc9393/)
- [CycloneDX](https://cyclonedx.org/)
- [SPDX](https://spdx.dev/)
- [goSWID](https://github.com/veraison/swid)

Using the uSWID tool allows you to **create**, **fix-up**, **convert** and **merge** SBOM metadata to and from most of those formats, with the initial focus being functionality useful for firmware files.

uSWID supports importing SBOM metadata from a few additional file formats:
