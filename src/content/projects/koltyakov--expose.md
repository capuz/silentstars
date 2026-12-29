---
repo: "koltyakov/expose"
name: "expose"
description: "🚀 Self-hosted HTTP tunnel for exposing local apps and static sites with automatic HTTPS, built-in WAF, and a real-time terminal dashboard"
readmeQualityOk: true
url: "https://github.com/koltyakov/expose"
homepage: "https://expose.varro.one"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["acme", "golang", "ngrok-alternative", "self-hosted", "letsencrypt", "reverse-proxy", "waf", "websocket", "homelab", "http-tunnel"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-15T17:40:04Z"
lastCommitAt: "2026-12-29T17:39:23Z"
lastReleaseAt: "2026-02-21T20:27:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 70
maintainers: ["koltyakov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1158639271/95c2e14e-4c24-4637-b9b5-29dd2a5b0d4e"
---

# expose

**expose** is a self-hosted HTTP tunnel. Run your own server, then expose local HTTP ports from any machine - no third-party tunnel service required.

## Features

- **HTTPS-only** public traffic with automatic TLS (ACME) or static wildcard certificates
- **Built-in WAF** blocks SQL injection, XSS, path traversal, and other attacks before they reach your app, including bounded JSON/form/text body inspection
- **Static site publishing** via `expose static` for quick docs, SPAs, and local folders
- **Server-hosted static sites** via `expose pub`, with persistent URLs, optional expiry, guarded archive uploads, and live stats via `expose pub connect`
- **Multi-route configs** via `expose.yml` - expose multiple services under one subdomain with path-based routing and redirects
- **Server-local services** via `EXPOSE_BYPASSES` - reserve subdomains for local HTTP ports, with WAF enabled by default. See [server configuration](https://github.com/koltyakov/expose/blob/HEAD/docs/server-configuration.md#server-local-services).
