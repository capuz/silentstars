---
repo: "konstruktoid/hardened-images"
name: "hardened-images"
description: "Packer templates to create hardened Ubuntu server images."
readmeQualityOk: true
url: "https://github.com/konstruktoid/hardened-images"
language: "Shell"
languages: ["Shell", "HCL"]
languagePcts: [54, 46]
topics: ["ubuntu", "compliance", "hardening", "packer-template", "packer", "security", "ovf", "ansible", "azure", "azure-devops"]
stars: 94
forks: 23
openIssues: 0
closedIssues: 7
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2019-08-27T19:14:14Z"
lastCommitAt: "2026-12-29T17:58:26Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 49
maintainers: ["konstruktoid", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/0fc1dc59b5f0ed73fe4d0ece8425d6ff55b6f46f0cc6194c79c8fc034d0e318b/konstruktoid/hardened-images"
fundingLinks: ["GITHUB:https://github.com/konstruktoid"]
---

# Hardened Ubuntu server templates

This is a repository containing [Packer](https://www.packer.io/)
templates to create a hardened [Ubuntu](https://releases.ubuntu.com) server.

There are templates available for creating a
- [Azure virtual machine image](https://learn.microsoft.com/en-us/azure/virtual-machines/linux/build-image-with-packer)
- [QEMU](https://www.qemu.org/) `.qcow2` disk image
- [Vagrant](https://developer.hashicorp.com/vagrant) box for the
  [vagrant-libvirt](https://vagrant-libvirt.github.io/vagrant-libvirt/) provider,
  packaged from the `.qcow2` image

[Ubuntu 26.04 LTS (Resolute Raccoon)](https://cloud-images.ubuntu.com/resolute/)
is the default base image. For the QEMU image, point `var.iso_url` and
`var.iso_checksum` at another directory under
[cloud-images.ubuntu.com](https://cloud-images.ubuntu.com/) to build a different
release, and set `var.release_version` to match. The Azure image is selected
with `image_offer` and `image_sku` in `ubuntu-azure-vars.json`.
