---
repo: "zapstiko/S3-Checker"
name: "S3-Checker"
description: "S3-Checker is a fast, concurrent AWS S3 bucket discovery tool designed for security researchers, bug bounty hunters, and penetration testers."
readmeQualityOk: true
url: "https://github.com/zapstiko/S3-Checker"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-02-26T20:10:22Z"
lastCommitAt: "2026-11-28T12:09:57Z"
lastReleaseAt: "2026-11-28T12:12:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 74
undervaluedScore: 35
maintainers: ["zapstiko"]
openGraphImageUrl: "https://opengraph.githubassets.com/e819c689f0add6f895b258c1c932a2e034e13fb2f7cd052ff4e9268cd8ba9f31/zapstiko/S3-Checker"
---

# S3 Checker

Fast, focused AWS S3 bucket discovery, exposure auditing, and subdomain-takeover detection written in Go.

S3 Checker generates high-probability bucket names for a target, validates them, detects the bucket's region, classifies anonymous access, and can enumerate readable bucket configuration. It also finds dangling S3 CNAMEs and ships a large, shareable wordlist built for community use.

```
s3-checker -t example -p
```

## Features

- Target-aware permutation engine (brand, domain, and URL inputs)
- Deep mode with services, environments, years, numbers, and regions
- Exact-mode scanning for external wordlists
- Remote wordlists over HTTPS (`-w https://...`)
- Correct S3 status handling (`200` public, `403` private, `404` unclaimed)
- Automatic region detection via `x-amz-bucket-region`
- Path-style addressing for dotted bucket names (avoids TLS wildcard failures)
- Read-only permission and exposure enumeration
- Public policy analysis (principal, action, condition)
- Public object discovery through listing or safe `HEAD` probes
- Dangling S3 CNAME and `NoSuchBucket` takeover detection
- AWS and S3-compatible providers (DigitalOcean, Wasabi, Backblaze B2, Linode,…
