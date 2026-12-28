---
repo: "libracoder/kiri-forge"
name: "kiri-forge"
description: "The modern image builder for containers. Builds your Dockerfiles up to 30× faster than BuildKit, as one binary with no daemon."
readmeQualityOk: true
url: "https://github.com/libracoder/kiri-forge"
homepage: "https://runkiri.com/forge"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["buildkit", "ci-cd", "container-image", "containers", "devops", "docker", "docker-build", "dockerfile", "image-builder", "kiri"]
stars: 94
forks: 13
openIssues: 2
closedIssues: 12
watchers: 1
contributors: 6
recentReleases: 6
createdAt: "2026-11-21T07:44:21Z"
lastCommitAt: "2026-12-28T14:40:18Z"
lastReleaseAt: "2026-12-15T14:34:07Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 95
undervaluedScore: 40
maintainers: ["libracoder", "shayonj", "Fellmonkey"]
openGraphImageUrl: "https://opengraph.githubassets.com/20da6b3f9d3d0053d90c6d7522bf08472161060b93b0add4070e66e70812b7c1/libracoder/kiri-forge"
fundingLinks: ["GITHUB:https://github.com/libracoder"]
---

# Kiri Forge: the modern image builder for containers

**Cut your image build time by up to 90%, on your laptop and in CI.**

Forge builds the Dockerfiles you already have and gives you the same image
`docker build` gives you. It is written from scratch in Rust, ships as one
binary and needs no daemon. On the same Dockerfiles it finishes up to 30×
sooner than BuildKit.

- [Website](https://runkiri.com/forge)
- [How fast](#how-fast)
- [Install](#install)
- [Build your first image](#build-your-first-image)
- [Everyday use](#everyday-use)
- [In CI: GitHub Actions and GitLab CI](#in-ci)
- [Why it is fast](#why-it-is-fast)
- [Known issues](#known-issues-and-limits)

## How fast

The same Dockerfiles, built by Kiri Forge, by BuildKit on its own
(`buildctl`) and by `docker buildx`:
