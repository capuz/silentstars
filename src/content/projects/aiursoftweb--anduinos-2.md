---
repo: "AiursoftWeb/AnduinOS-2"
name: "AnduinOS-2"
description: "AnduinOS is a custom Ubuntu-based Linux distribution that offers a familiar and easy-to-use experience for anyone moving to Linux."
readmeQualityOk: true
url: "https://github.com/AiursoftWeb/AnduinOS-2"
homepage: "https://www.anduinos.com/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["debian", "linux-custom-image", "linux-distribution", "ubuntu"]
stars: 99
forks: 24
openIssues: 9
closedIssues: 41
watchers: 5
contributors: 5
recentReleases: 2
createdAt: "2026-05-28T08:39:56Z"
lastCommitAt: "2026-12-22T12:46:24Z"
lastReleaseAt: "2026-10-25T16:32:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 40
maintainers: ["Cicibot2026", "Anduin2017"]
openGraphImageUrl: "https://opengraph.githubassets.com/8375782662a9b660034eae52b8b04aa69cac89849dc2af6e1d0ebc69e14a80b1/AiursoftWeb/AnduinOS-2"
---

# Aiursoft AnduinOS 2

**AnduinOS 2** is the declarative live and installation ISO build system for AnduinOS — a desktop Linux distribution built on an Ubuntu LTS base.

Every layer of the distribution is open-source, from image assembly to Debian packaging and repository tooling. For the legacy 1.x line, see [AnduinOS 1](https://github.com/Anduin2017/AnduinOS).

## Overview

### What is AnduinOS 2?

This repository declaratively assembles bootable `amd64` and `arm64` AnduinOS images from a minimal Ubuntu root filesystem (`debootstrap`), ordered build stages under `mods/`, signed packages published to `packages.anduinos.com`, and a Dracut Live SquashFS, verified by automated QEMU acceptance tests.
