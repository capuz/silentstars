---
repo: "rice-awa/dsh-lan-gateway"
name: "dsh-lan-gateway"
description: "Securely expose DeepSeek Harness's Web GUI to your local network or the public internet, with built-in password authentication and optional TLS support."
originalDescription: "把 DeepSeek Harness 的 Web GUI 安全地开放到局域网或公网，自带密码鉴权，支持可选的TLS。Securely expose DeepSeek Harness's Web GUI to your local network or the public internet, with built-in password authentication and TLS support."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rice-awa/dsh-lan-gateway"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["deepseek-harness", "deepseek-harness-plugins", "dsh", "dsh-plugin", "gateway", "nodejs", "plugin-discovery"]
stars: 9
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-08-16T05:31:58Z"
lastCommitAt: "2026-12-31T11:23:15Z"
lastReleaseAt: "2026-12-31T11:24:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 32
maintainers: ["rice-awa", "xain"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6031110f06003b787fbe20341e5f8b795e876e49739f3df65fbb17bdec48c5b/rice-awa/dsh-lan-gateway"
---

`dsh web` explicitly rejects `--host 0.0.0.0` so that remote code execution is not exposed to the network. This plugin keeps dsh bound only to `127.0.0.1`, and starts a separate reverse proxy listening on the unspecified address (dual-stack, so both IPv4 and IPv6 clients can connect). The proxy forwards to the loopback port and rewrites `Host` / `Origin`.

Denied by default: loopback, LAN, and public-internet sources must all first obtain an HMAC session cookie from the gateway login page. LAN passwordless access requires explicitly enabling `lanPasswordless`, which is off by default. The base requires **dsh 0.2.0 / 0.2.1 / 0.2.2, 0.2.3 from 0.2.3-alpha.2 onward, 0.3.0 from 0.3.0-rc.2 onward, or 0.4.0 from 0.4.0-alpha.1 onward**. `engines.dsh` and the `@deepseek-ai/dsh-*` peer ranges both declare these versions; 0.1.7 and earlier are no longer supported. The gateway relays one shared upstream session within the process. The upstream's own authorization still gates each request; the gateway only decides who may use that session.
