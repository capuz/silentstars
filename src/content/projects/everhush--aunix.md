---
repo: "everhush/aunix"
name: "aunix"
description: "Simple but flexible Distro installer, that does the Least."
readmeQualityOk: true
url: "https://github.com/everhush/aunix"
homepage: "https://github.com/imxade/aunix/wiki"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["alpine", "arch", "artix", "funtoo", "gentoo", "guix", "install", "kiss", "linux", "luks"]
stars: 24
forks: 0
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-07-06T11:51:43Z"
lastCommitAt: "2026-12-04T04:36:18Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 36
maintainers: ["imxade"]
openGraphImageUrl: "https://opengraph.githubassets.com/352b1ef006c7d8faf6a8ab7702a02a20c916303d3ae60da160044a0a24a61134/everhush/aunix"
---

# Aunix: Minimal Linux distribution installer

Aunix is an experimental shell-based Linux installation project. Its goal is to install and configure Linux distributions from an existing Linux environment with minimal additional installer infrastructure.

## Project status

This is early historical installer code, not a verified production installation utility. The current repository contains the [installation script](https://github.com/everhush/aunix/blob/HEAD/i.sh) and license text. It has not been qualified against current distributions or hardware. Some of its historical asset paths are not present in the repository.

**Do not execute this script on a personal or production system.** It performs privileged disk, filesystem, bootloader and account operations. The historical implementation contains unsafe temporary package-signature settings and root-account behavior that require review and remediation before use. Back up important data and use an isolated, disposable virtual machine for any authorized investigation.
