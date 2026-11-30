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
stars: 32
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-21T07:44:21Z"
lastCommitAt: "2026-11-30T15:15:50Z"
lastReleaseAt: "2026-11-30T12:25:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 42
maintainers: ["libracoder"]
openGraphImageUrl: "https://opengraph.githubassets.com/0cdf8b247da5f69377cfbd40af5b8f5de2e5aa8348d1ca3eed52e2c4d8a24be6/libracoder/kiri-forge"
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
