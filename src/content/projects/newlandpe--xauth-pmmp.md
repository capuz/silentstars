---
repo: "newlandpe/xauth-pmmp"
name: "xauth-pmmp"
description: "A simple, secure, and extensible authentication plugin for PocketMine-MP, modernized for 2FA integration. Forked from LuthMC's XAuth."
readmeQualityOk: true
url: "https://github.com/newlandpe/xauth-pmmp"
homepage: "https://newlandpe.github.io/docs/xauth/clients/pmmp/"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["2fa", "authentication", "minecraft-be", "pocketmine-mp", "pocketmine-plugin", "security", "minecraft", "php", "php8", "xauth-ecosystem"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 5
createdAt: "2025-07-30T16:46:08Z"
lastCommitAt: "2026-12-29T23:31:54Z"
lastReleaseAt: "2026-12-28T21:41:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 88
maintainers: ["ChernegaSergiy", "dependabot[bot]", "ampagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ad772c41132118f40fb14a2636b099ae3d3187dde8b7154f8ce3f37a076a61f/newlandpe/xauth-pmmp"
postedAt: "2026-12-14T20:04:36.504Z"
---

# <img src="https://raw.githubusercontent.com/newlandpe/xauth-pmmp/HEAD/.github/logo.png" align="right" width="128" alt="XAuth logo">XAuth (`xauth-pmmp`) [](https://github.com/newlandpe/xauth-pmmp/actions/workflows/build.yml)

> **Caution**
>
> **Experimental Software Notice**
>
> `xauth-pmmp` v2.0 is a rewrite of XAuth designed to operate as a thin PocketMine-MP / Axolotl-PM 5 client plugin for the centralized [`xauthd`](https://github.com/newlandpe/xauthd) authentication daemon over a single persistent TCP/TLS NDJSON-RPC socket.
>
> - **Works out of the box** on standard PocketMine-MP / Axolotl-PM PHP binaries — no `ext-grpc` or `ext-protobuf` required.
> - Backward compatibility with v1.x local SQLite/MySQL storage is **not** provided; accounts, password hashes, brute-force lockouts, TOTP secrets, and sessions live in `xauthd`.

PocketMine-MP / Axolotl-PM 5 authentication plugin powered by the centralized [`xauthd`](https://github.com/newlandpe/xauthd) Rust daemon.
