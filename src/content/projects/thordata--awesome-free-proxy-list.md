---
repo: "Thordata/awesome-free-proxy-list"
name: "awesome-free-proxy-list"
description: "Daily-verified free proxy list with GeoIP country, latency tiers, anonymity ratings, survival streaks, Clash/V2Ray subscriptions and a live dashboard. Runs entirely on GitHub Actions."
readmeQualityOk: true
url: "https://github.com/Thordata/awesome-free-proxy-list"
homepage: "https://thordata.github.io/awesome-free-proxy-list/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["free-proxy", "free-proxy-list", "http-proxy", "https-proxy", "proxy", "proxy-list", "proxy-pool", "socks-proxy", "socks5", "web-scraping-crawling-automation-python"]
stars: 81
forks: 17
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-26T06:52:44Z"
lastCommitAt: "2026-12-24T12:34:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 41
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5a514e04c3e4f7fca760efea71c2f071771d2c8df6e829aab8411127ce42151/Thordata/awesome-free-proxy-list"
---

🌐 [在线仪表盘 / Live Dashboard](https://thordata.github.io/awesome-free-proxy-list/) · 🔗 [Clash 订阅](https://thordata.github.io/awesome-free-proxy-list/data/clash/all.yaml) · 📦 [全部代理 all.txt](https://github.com/Thordata/awesome-free-proxy-list/blob/HEAD/proxies/all.txt) · 📊 [统计 summary.json](https://github.com/Thordata/awesome-free-proxy-list/blob/HEAD/proxies/summary.json)

---

> **Why this exists.** 99% of free-proxy repos hand you a raw `ip:port` list — no country, no latency, no anonymity, no way to know if it leaks your real IP, no way to import it. This repo attaches full metadata to every proxy: **GeoIP country, latency tier, anonymity rating, survival streak, ASN-based IP-type**, plus prebuilt Clash/V2Ray subscriptions and a searchable dashboard. GitHub Actions verifies **daily + every 6h**, zero server cost.

```bash
# first successful action — grab the working list, sorted by latency
curl -s https://raw.githubusercontent.com/Thordata/awesome-free-proxy-list/main/proxies/all.txt | head
```

## 📊 Live stats

Last update (UTC): **2026-12-24T12:29:59+00:00**
