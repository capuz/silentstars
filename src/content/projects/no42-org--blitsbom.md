---
repo: "no42-org/blitsbom"
name: "blitsbom"
description: "Pixelperfect SBOM analytics – no cloud and no tracking"
readmeQualityOk: true
url: "https://github.com/no42-org/blitsbom"
homepage: "https://blitsbom.eu"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [62]
topics: ["opensource", "sbom", "self-hosting"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 62
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-27T14:51:00Z"
lastCommitAt: "2026-12-01T11:50:16Z"
lastReleaseAt: "2026-05-20T21:35:45Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 62
maintainers: ["dependabot[bot]", "indigo423"]
openGraphImageUrl: "https://opengraph.githubassets.com/42af30cc1b151a5d34e5e8df725c335a26c979e47f1af4dc032c0d73e1d71041/no42-org/blitsbom"
fundingLinks: ["GITHUB:https://github.com/indigo423", "KO_FI:https://ko-fi.com/indigo423"]
---

# <img src="https://raw.githubusercontent.com/no42-org/blitsbom/main/assets/logo-wordmark.svg" alt="blitsbom" width="192" height="44">

A zero-install viewer for [CycloneDX](https://cyclonedx.org/) and [SPDX](https://spdx.dev/) SBOM files. Drop a `bom.json`, get a clean searchable view of your dependencies, hand it to legal as a CSV or PDF.

**Looking for the GitHub Action?** It turns an SBOM into a single self-contained HTML report you can attach to a release — jump to [Release reports (CI)](#release-reports-ci).

> **Privacy:** every byte stays in your browser. No upload, no phone-home, no telemetry. The page works with the network cable unplugged.

## Quick start

### Just run it locally

The fastest way to run blitsbom in your own environment.

```plain
# Grab the release artifact + checksum
mkdir blitsbom && cd blitsbom
curl -fLO https://github.com/no42-org/blitsbom/releases/download/v0.9.3/blitsbom-0.9.3.zip
curl -fLO https://github.com/no42-org/blitsbom/releases/download/v0.9.3/blitsbom-0.9.3.sha512

# Verify integrity (exits non-zero if the bundle was tampered with)
sha512sum -c blitsbom-0.9.3.sha512
```
