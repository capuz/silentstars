---
repo: "nguyenduytan/NDT-Proxy-Scraper"
name: "NDT-Proxy-Scraper"
description: "Automated public proxy list scraper and checker"
readmeQualityOk: true
url: "https://github.com/nguyenduytan/NDT-Proxy-Scraper"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["free-proxies", "free-proxy", "free-proxy-list", "proxy", "proxy-checker", "proxy-list", "proxy-scraper"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-02T07:00:46Z"
lastCommitAt: "2026-12-22T08:54:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/708857d9ca1ca95d89e9eceedc601b3496da2e7e653554f817de9a4f27a5756b/nguyenduytan/NDT-Proxy-Scraper"
---

# NDT Proxy Scraper

Automatically collects public HTTP, SOCKS4 and SOCKS5 proxy endpoints, removes duplicates, filters invalid addresses, and publishes plain-text lists maintained by **Tony Nguyen**.

- **Total proxy:** 20,946
- **HTTP:** 8,866
- **SOCKS4:** 4,725
- **SOCKS5:** 10,228
- **Last update:** Tue, 22 Dec 2026 15:54:03 ICT

## Download lists

Each file contains one `ip:port` entry per line after the header:

- [HTTP proxies](https://github.com/nguyenduytan/NDT-Proxy-Scraper/blob/HEAD/http.txt)
- [SOCKS4 proxies](https://github.com/nguyenduytan/NDT-Proxy-Scraper/blob/HEAD/socks4.txt)
- [SOCKS5 proxies](https://github.com/nguyenduytan/NDT-Proxy-Scraper/blob/HEAD/socks5.txt)

### HTTP (8,866 proxies)

```bash
curl -fsSL https://raw.githubusercontent.com/nguyenduytan/NDT-Proxy-Scraper/main/http.txt -o http.txt
```

### SOCKS4 (4,725 proxies)

```bash
curl -fsSL https://raw.githubusercontent.com/nguyenduytan/NDT-Proxy-Scraper/main/socks4.txt -o socks4.txt
```

### SOCKS5 (10,228 proxies)

```bash
curl -fsSL https://raw.githubusercontent.com/nguyenduytan/NDT-Proxy-Scraper/main/socks5.txt -o socks5.txt
```
