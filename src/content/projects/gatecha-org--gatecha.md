---
repo: "gatecha-org/gatecha"
name: "gatecha"
description: "Free, open-source (MIT) ALTCHA-compatible CAPTCHA server: API keys, multi-site, statistics. A lighter alternative to ALTCHA Sentinel."
readmeQualityOk: true
url: "https://github.com/gatecha-org/gatecha"
homepage: "https://gatecha.org"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [59, 20]
topics: ["altcha", "anti-spam", "bot-protection", "captcha", "captcha-service", "docker", "golang", "proof-of-work", "self-hosted", "selfhosted"]
stars: 33
forks: 6
openIssues: 2
closedIssues: 8
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-02-21T22:21:07Z"
lastCommitAt: "2026-12-28T16:12:59Z"
lastReleaseAt: "2026-08-26T13:02:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 53
maintainers: ["Upellift99", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1163616686/f9579122-94ab-4592-8ccc-eea5e6b3102e"
---

# GateCHA

**Self-hosted ALTCHA CAPTCHA management with API keys, multi-site support, and statistics.**

🌐 **[Website](https://gatecha.org)** · 📖 **[Documentation](https://gatecha.org/docs)** · 🧩 **[WordPress plugin](https://github.com/gatecha-org/gatecha-wordpress)**

> **Important**
>
> **GateCHA has moved to the [`gatecha-org`](https://github.com/gatecha-org) organization.** Releases after v0.13.3 are published as `ghcr.io/gatecha-org/gatecha` only. `ghcr.io/upellift99/gatecha` stopped at v0.13.3 and receives no further updates: replace the image name in your `docker-compose.yml` or `docker run` command. Old `github.com/Upellift99/GateCHA` links redirect automatically.

GateCHA is a free, open-source alternative to [ALTCHA Sentinel](https://altcha.org/docs/sentinel/), ALTCHA's commercial self-hosted server. It wraps the [ALTCHA](https://altcha.org/) proof-of-work CAPTCHA protocol with a management layer: API key management, per-site configuration, replay protection, and a dashboard with statistics. GateCHA is not affiliated with ALTCHA.
