---
repo: "cmu-sei/vtunnel"
name: "vtunnel"
description: "vTunnel is a tool that proxies IP traffic between guest and host networks by using the VSOCK protocol."
readmeQualityOk: true
url: "https://github.com/cmu-sei/vtunnel"
language: "C"
languages: ["C"]
languagePcts: [80]
stars: 28
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2018-10-22T17:43:21Z"
lastCommitAt: "2026-11-30T19:29:20Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 28
maintainers: ["sei-awelle"]
openGraphImageUrl: "https://opengraph.githubassets.com/09710f00274f821c8dd8aba924517d2d4a2c324b3599c1913466da77c394d407/cmu-sei/vtunnel"
---

# Introduction
This project provides the ability to tunnel IP traffic through the hypervisor
so that connections can be proxied into or out of virtual machines.

vtunnel - initiates vsock tunnels

# Layout of this repo
This repo is laid out so that it may be dropped into the build tree for various
operating systems and compiled with their build system rather than the usual
automake process (./configure; make; make install).

The structure of this project's repository is as follows:
```
vtunnel/ - files in this directory exist for building the .ipkg for OpenWrt, the .deb for Debian variants, and the .rpm for RHEL variants.
vtunnel/Android.mk - android makefile
vtunnel/Config.in - used in OpenWrt build system to populate menu for `make menuconfig`
vtunnel/Doxygen - used to generate html files for documentation
vtunnel/rpmmacros - used to build the .rpm package
vtunnel/Makefile - OpenWrt Makefile
vtunnel/vtunnel.spec = used to build the .rpm package
```
