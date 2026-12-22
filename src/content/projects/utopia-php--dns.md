---
repo: "utopia-php/dns"
name: "dns"
description: "Lite & fast micro PHP DNS server abstraction that is **easy to use**."
readmeQualityOk: true
url: "https://github.com/utopia-php/dns"
language: "PHP"
languages: ["PHP"]
languagePcts: [99]
stars: 9
forks: 1
openIssues: 1
closedIssues: 1
watchers: 5
contributors: 16
recentReleases: 0
createdAt: "2021-12-19T05:37:10Z"
lastCommitAt: "2026-12-22T10:33:50Z"
lastReleaseAt: "2025-10-14T05:16:29Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 51
maintainers: ["ChiragAgg5k", "HarshMN2345", "loks0n"]
openGraphImageUrl: "https://opengraph.githubassets.com/20da4bc7be877bd50332e67da895f9b9500bb1b3b7e62feb34f46bbf86b06748/utopia-php/dns"
---

# Utopia DNS

> **Important**
>
> This repository is a read-only mirror of [`packages/dns`](https://github.com/appwrite/appwrite/tree/main/packages/dns) in [appwrite/appwrite](https://github.com/appwrite/appwrite). Development happens there — please open issues and pull requests against appwrite/appwrite.

Utopia DNS is a modern PHP 8.3 toolkit for building DNS servers and clients. It provides a fully-typed DNS message encoder/decoder, pluggable resolvers, and telemetry hooks so you can stand up custom authoritative or proxy DNS services with minimal effort.

Although part of the [Utopia Framework](https://github.com/utopia-php/framework) family, the library is framework-agnostic and can be used in any PHP project.

## Installation

```bash
composer require utopia-php/dns
```

The library requires PHP 8.5+ with the `ext-sockets` extension. The Swoole adapter additionally needs the `ext-swoole` extension.

## Quick start

Create an authoritative DNS server by wiring an adapter (which transports to listen on) and a resolver (how records are answered). The example below uses the native PHP socket adapter with UDP and TCP transports and the in-memory zone resolver.
