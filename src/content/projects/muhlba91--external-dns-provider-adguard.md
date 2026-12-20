---
repo: "muhlba91/external-dns-provider-adguard"
name: "external-dns-provider-adguard"
description: "ExternalDNS webhook provider for AdGuard"
readmeQualityOk: true
url: "https://github.com/muhlba91/external-dns-provider-adguard"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["adguard", "external-dns", "kubernetes"]
stars: 82
forks: 7
openIssues: 2
closedIssues: 12
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2023-10-30T16:39:43Z"
lastCommitAt: "2026-12-20T09:37:25Z"
lastReleaseAt: "2024-08-09T06:38:05Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 96
undervaluedScore: 48
maintainers: ["renovate[bot]", "muhlba91", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c187f5a8362ecd5430030b4563f9ff69dbaa213bed7e5f8125a9d11265335a9/muhlba91/external-dns-provider-adguard"
fundingLinks: ["GITHUB:https://github.com/muhlba91", "BUY_ME_A_COFFEE:https://buymeacoffee.com/muhlba91"]
discussionCount: 0
---

# ExternalDNS - AdGuard Home Provider (Webhook)

The AdGuard Home Provider Webhook for [ExternalDNS](https://github.com/kubernetes-sigs/external-dns) manages [AdGuard Home filtering rules](https://github.com/AdguardTeam/AdGuardHome/wiki/Hosts-Blocklists#adblock-style).

The provider is based on <https://github.com/ionos-cloud/external-dns-ionos-webhook>.

> **Warning**
>
> This provider can overwrite existing AdGuard Home filtering rules within its domain filter.
> Review the [limitations](#limitations) before deploying.

## Supported DNS Record Types

- `A`
- `AAAA`
- `CNAME`
- `TXT`
- `SRV`
- `NS`
- `PTR`
- `MX`

## AdGuard Home Filtering Rules

The provider manages AdGuard Home filtering rules in Adblock-style syntax, which can represent all supported DNS record types.

Each record is added in the format `|DNS.NAME^$dnsrewrite=NOERROR;RECORD_TYPE;TARGET,important` (without `,important` when `ADGUARD_SET_IMPORTANT_FLAG` is `false`). Examples:

```txt
|my.domain.com^$dnsrewrite=NOERROR;A;1.2.3.4,important
|my.domain.com^$dnsrewrite=NOERROR;AAAA;1111:2222::3,important
```
