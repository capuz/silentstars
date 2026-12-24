---
repo: "lightpanda-io/browser-docker"
name: "browser-docker"
description: "Official Docker image for Lightpanda browser"
readmeQualityOk: true
url: "https://github.com/lightpanda-io/browser-docker"
language: "Dockerfile"
languages: ["Dockerfile"]
languagePcts: [100]
stars: 14
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-06-19T21:54:56Z"
lastCommitAt: "2026-12-24T10:46:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 39
maintainers: ["krichprollsch"]
openGraphImageUrl: "https://opengraph.githubassets.com/f19fd571f5c4d787585c2b12e46bccd5fd4c32639c9e0c0afdc2c295c220de9c/lightpanda-io/browser-docker"
---

# Lightpanda Browser

Official Docker image for [Lightpanda
browser](https://github.io/lightpanda-io/browser).

Lightpanda is the open-source browser made for headless usage:

- Javascript execution
- Support of Web APIs
- Compatible with CDP clients like Playwright, Puppeteer or Chromedp.

Fast web automation for AI agents, LLM training, scraping and testing:

- Ultra-low memory footprint (9x less than Chrome)
- Exceptionally fast execution (11x faster than Chrome)
- Instant startup

## Image variants

| Tags | Base | Command format |
|---|---|---|
| `latest-glibc`, `nightly-glibc`, `VERSION-glibc` | `scratch`, with glibc | `fetch ...` |
| `latest-musl`, `nightly-musl`, `VERSION-musl` | `scratch`, static binary | `fetch ...` |
| `latest`, `nightly`, `VERSION` (deprecated) | Debian | `lightpanda fetch ...` |

### Debian image deprecation

The Debian image is deprecated. The `latest`, `nightly` and `VERSION` tags still
use it, but they will move to the glibc image in a future release.

To migrate, use a `-glibc` or `-musl` tag and remove `lightpanda` from the start
of your command:
