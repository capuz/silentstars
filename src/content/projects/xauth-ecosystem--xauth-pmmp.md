---
repo: "xauth-ecosystem/xauth-pmmp"
name: "xauth-pmmp"
description: "A simple, secure, and extensible authentication plugin for PocketMine-MP, modernized for 2FA integration. Forked from LuthMC's XAuth."
readmeQualityOk: true
url: "https://github.com/xauth-ecosystem/xauth-pmmp"
homepage: "https://xauth.fyennyi.pp.ua/"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["2fa", "authentication", "minecraft-be", "pocketmine-mp", "pocketmine-plugin", "security", "minecraft", "php", "php8", "xauth-ecosystem"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-07-30T16:46:08Z"
lastCommitAt: "2026-12-14T19:54:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 68
undervaluedScore: 69
maintainers: ["ChernegaSergiy", "ChernegaVitaliy"]
openGraphImageUrl: "https://opengraph.githubassets.com/bae559fa1a441cc379e0e0a5efb63dc6b7b6aedd35f202255041a12b2a7b13ed/xauth-ecosystem/xauth-pmmp"
---

# XAuth (`xauth-pmmp`)

> **Caution**
>
> **Experimental Software Notice**
>
> `xauth-pmmp` v2.0 is a rewrite of XAuth designed to operate as a thin PocketMine-MP 5 client plugin for the centralized [`xauthd`](https://github.com/xauth-ecosystem/xauthd) authentication daemon over gRPC.
>
> - **Requires a custom PHP binary** with `ext-grpc` and `ext-protobuf` enabled.
> - Backward compatibility with v1.x local SQLite/MySQL storage is **not** provided; accounts, password hashes, brute-force lockouts, TOTP secrets, and sessions live in `xauthd`.

PocketMine-MP 5 authentication plugin powered by the centralized [`xauthd`](https://github.com/xauth-ecosystem/xauthd) Rust daemon.
