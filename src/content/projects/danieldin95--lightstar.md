---
repo: "danieldin95/lightstar"
name: "lightstar"
description: "LightStar is an AI-oriented automated testing platform built on libvirt."
readmeQualityOk: true
url: "https://github.com/danieldin95/lightstar"
language: "JavaScript"
languages: ["JavaScript", "Go"]
languagePcts: [48, 39]
topics: ["kvm", "cloud", "libvirt", "web-manager", "golang", "linux", "ai-native-libvirt"]
stars: 17
forks: 8
openIssues: 2
closedIssues: 9
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2019-03-01T08:14:04Z"
lastCommitAt: "2026-12-16T09:11:17Z"
lastReleaseAt: "2020-07-09T02:56:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 91
undervaluedScore: 68
maintainers: ["danieldin95"]
openGraphImageUrl: "https://opengraph.githubassets.com/08f42ed6c3d66188a852c65ad3392eab90f969d58bc9c3dea51691d507c27631/danieldin95/lightstar"
---

[English](https://github.com/danieldin95/lightstar/blob/HEAD/README.md) | [简体中文](https://github.com/danieldin95/lightstar/blob/HEAD/README.zh-CN.md)

# LightStar

LightStar is an AI-oriented automated testing platform built on libvirt. It gives
AI agents and CI/CD control loops disposable virtual environments plus
machine-readable facts about them, and exposes the whole lifecycle through a web
Dashboard, REST API, `starctl` command line client and a Python SDK. The same
platform manages virtual machines, virtual networks, storage and Linux bridges.

Beyond VM management it ships an automation surface designed for AI agents and
CI: guest templates and images, scoped API tokens, background tasks, SSH access
with browser WebSSH and user-space port mappings, project environments that
create a guest from an image, inject an SSH deploy key and clone a git repository
on first boot, and a standard-library Python SDK for the same API.

The product is organized around two scenarios: SSH-reachable development/test
environments, and disposable AI/CI-driven automated test environments. Both
share the same Environment/Instance model and automation API.
