---
repo: "valnesfjord/tg-ws-proxy-rs"
name: "tg-ws-proxy-rs"
description: "Telegram MTProto WebSocket Bridge Proxy — a Rust vibecoded port of Flowseal/tg-ws-proxy"
readmeQualityOk: true
url: "https://github.com/valnesfjord/tg-ws-proxy-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["cloudflare-workers", "mtproto", "openwrt", "proxy", "rust", "telegram", "tokio", "websocket"]
stars: 365
forks: 29
openIssues: 2
closedIssues: 71
watchers: 8
contributors: 9
recentReleases: 0
createdAt: "2026-04-01T18:16:06Z"
lastCommitAt: "2026-12-05T19:41:12Z"
lastReleaseAt: "2026-04-13T19:39:29Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 29
maintainers: ["valnesfjord", "Runnin4ik", "debagi4"]
openGraphImageUrl: "https://opengraph.githubassets.com/7bb8067c5754cceed1c3f7bf4d0990ee52c89a158fa180dd4fce7857e598e7d2/valnesfjord/tg-ws-proxy-rs"
discussionCount: 3
---

# tg-ws-proxy-rs

**Telegram MTProto WebSocket Bridge Proxy** — a Rust **vibecoded** port of
[Flowseal/tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy).

Listens for Telegram Desktop's MTProto connections on a local port and
tunnels them through WebSocket (TLS) connections to Telegram's DC servers.

Telegram channel: [@tg_ws_proxy_rs](https://t.me/tg_ws_proxy_rs).

```
Telegram Desktop → MTProto (TCP 1443) → tg-ws-proxy-rs → WS (TLS 443) → Telegram DC
                                                         ↘ CF proxy (kws{N}.{cf-domain}) → Telegram DC  (WS via Cloudflare)
                                                         ↘ CF Worker (*.workers.dev) → Telegram DC  (TCP tunnel via Cloudflare)
                                                         ↘ upstream MTProto proxy → Telegram DC  (WS fallback)
                                                         ↘ direct TCP :443 → Telegram DC          (last resort)
```
