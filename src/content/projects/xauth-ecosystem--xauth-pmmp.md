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
contributors: 6
recentReleases: 0
createdAt: "2025-07-30T16:46:08Z"
lastCommitAt: "2026-12-21T14:22:09Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 80
maintainers: ["ChernegaSergiy", "ChernegaVitaliy", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/9616491a7ebcf5aa24eff14dc5c6367dce511f336d0ca0356e6303e517107e25/xauth-ecosystem/xauth-pmmp"
postedAt: "2026-12-14T20:04:36.504Z"
---

# XAuth (`xauth-pmmp`)

> **Caution**
>
> **Experimental Software Notice**
>
> `xauth-pmmp` v2.0 is a rewrite of XAuth designed to operate as a thin PocketMine-MP / Axolotl-PM 5 client plugin for the centralized [`xauthd`](https://github.com/xauth-ecosystem/xauthd) authentication daemon over a single persistent TCP/TLS NDJSON-RPC socket.
>
> - **Works out of the box** on standard PocketMine-MP / Axolotl-PM PHP binaries — no `ext-grpc` or `ext-protobuf` required.
> - Backward compatibility with v1.x local SQLite/MySQL storage is **not** provided; accounts, password hashes, brute-force lockouts, TOTP secrets, and sessions live in `xauthd`.

PocketMine-MP / Axolotl-PM 5 authentication plugin powered by the centralized [`xauthd`](https://github.com/xauth-ecosystem/xauthd) Rust daemon.
