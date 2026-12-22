---
repo: "homelab-alpha/openssl"
name: "openssl"
description: "Generate self-signed certificates suitable for your homelab environment, primarily for testing purposes. Avoid for production use."
readmeQualityOk: true
url: "https://github.com/homelab-alpha/openssl"
homepage: "https://homelab-alpha.nl/openssl"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["asymmetric-encryption", "certificate-authority", "cipher", "digital-signature", "encryption", "openssl", "openssl-commands", "public-key-infrastructure", "ssl-tls", "tls-certificates"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-03-22T15:50:08Z"
lastCommitAt: "2026-12-22T08:52:28Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 73
maintainers: ["homelab-alpha", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/776061703/46c8dd3e-fd50-428e-8440-08f5c0b2b8c8"
discussionCount: 1
---

# OpenSSL

OpenSSL configuration files and helper scripts to generate self-signed
certificates for a homelab.

> **Note**
>
>
> **Post-quantum version in development.** Version 1.0.0 moves every key to
> post-quantum ML-DSA (FIPS 204). It is developed and tested on the branch
> [`dev/v1.0.0/ml-dsa-migration`](https://github.com/homelab-alpha/openssl/tree/dev/v1.0.0/ml-dsa-migration),
> and it is not released yet: devices and browsers from Apple, Google, and
> Microsoft do not fully support ML-DSA certificates; broad support is expected
> in 2027. The scripts on this `main` branch keep using ECDSA and RSA. The
> [dev docs](https://homelab-alpha.nl/openssl/dev/) describe the new version.
