---
repo: "vetter-sh/vetter"
name: "vetter"
description: "IP blocklists built from live attacks & AI traffic: attack lists plus AI Shield for restricting AI traffic. Updated hourly, free up to 10,000 IPs."
readmeQualityOk: true
url: "https://github.com/vetter-sh/vetter"
homepage: "https://vetter.sh"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["blocklist", "brute-force", "cloudflare", "csf", "firewall", "ip-blocklist", "ipset", "iptables", "mikrotik", "nftables"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-19T14:36:58Z"
lastCommitAt: "2026-12-21T19:46:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 35
maintainers: ["haydenjames"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1503347568/4965bc4b-0b7d-4ccc-bf44-9ed0be22e4d3"
---

# Vetter

**IP blocklists built from live attacks & AI traffic. Updated every hour. Free up to 10,000 attackers plus 5,000 AI Shield IPs.**

Vetter lists addresses caught probing websites for exploits, brute-forcing logins and scanning ports on servers, websites and decoys we operate, plus **AI Shield**, a separate list for restricting AI traffic whatever its intent. Point your firewall, web server or WAF at a list URL and it keeps itself current.

Website: **https://vetter.sh** · Check an IP address: https://vetter.sh/#check

This repository holds the documentation, setup guides and policies. The lists themselves are served only from `https://vetter.sh/lists/`; there are no copies here. The code that collects and scores attacks stays private, so attackers can't learn how to avoid being listed.

## Quick start

```
https://vetter.sh/lists/vetter-all-7d.txt
```

Plain text, one IPv4 or IPv6 address per line, lines starting with `#` are comments. Most firewalls can take this URL as-is. Have a look:

```sh
curl -s https://vetter.sh/lists/vetter-all-7d.txt | head -n 8
```
