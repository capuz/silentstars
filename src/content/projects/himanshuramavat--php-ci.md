---
repo: "himanshuramavat/php-ci"
name: "php-ci"
description: "Lightweight production-ready PHP CI image with Composer, Docker, GitHub Actions, and GitLab CI support."
readmeQualityOk: true
url: "https://github.com/himanshuramavat/php-ci"
homepage: "https://himanshuramavat.github.io/php-ci-docs/"
language: "Dockerfile"
languages: ["Dockerfile", "Shell"]
languagePcts: [70, 30]
stars: 7
forks: 0
openIssues: 0
closedIssues: 32
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-05-22T07:15:35Z"
lastCommitAt: "2026-12-29T13:51:10Z"
lastReleaseAt: "2026-10-28T13:41:57Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 30
maintainers: ["himanshuramavat", "therohanparmar"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1246422799/61333aa0-7b7d-4476-95cc-9c72ef1462b3"
fundingLinks: ["GITHUB:https://github.com/himanshuramavat", "GITHUB:https://github.com/therohanparmar"]
discussionCount: 4
---

# php-ci — Reusable PHP CI Docker Image

Production-ready, reusable CI image for **TYPO3**, **Laravel**, and general **PHP** projects.

**Documentation:** https://himanshuramavat.github.io/php-ci-docs/ — guides for
TYPO3, Laravel, GitHub Actions, GitLab CI, Docker tags, and pinning.

Build once, push to GitHub Container Registry (GHCR) and [Docker Hub](https://hub.docker.com/r/himanshuramavat/php-ci), and reuse across:

- GitHub Actions
- GitLab CI
- Local development workflows
- Internal CI/CD infrastructure

**Primary image** (same tags on both registries)

```bash
ghcr.io/himanshuramavat/php-ci:8.5
himanshuramavat/php-ci:8.5
```

---

## Table of Contents

- Features
- Documentation
- Quick Start
- Image Tagging Strategy
- What's Included
- Project Structure
- Design Decisions
- Build / Login / Push / Pull
- Continuous Integration
- Publishing
- Consumer Examples
- Using this image from another org / CI
- Local Development
- Contributing
- Security
- Maintainer
- License

---

## Documentation

Full documentation is published at **[php-ci docs](https://himanshuramavat.github.io/php-ci-docs/)**:
