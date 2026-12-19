---
repo: "S1L3NT3XPL01T/cf-scanner-pro"
name: "cf-scanner-pro"
description: "A professional, multi-threaded CLI tool for finding clean Cloudflare IPs with rich terminal UI, quality scoring, TLS analysis, and export to CSV/JSON."
readmeQualityOk: true
url: "https://github.com/S1L3NT3XPL01T/cf-scanner-pro"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cleanip", "cli-tool", "cloudflare-ip-scanner", "ipscanner", "python", "scanner"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-08T07:14:01Z"
lastCommitAt: "2026-12-19T09:34:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 14
maintainers: ["S1L3NT3XPL01T"]
openGraphImageUrl: "https://opengraph.githubassets.com/c14fd9d92715fe8ad5e6eee36fa874e495ab852e0980347c8d1aa29e57fdd611/S1L3NT3XPL01T/cf-scanner-pro"
---

# CF Scanner Pro ✦

> Advanced Cloudflare Clean IP Scanner — Python 3.9+

A professional, multi-threaded CLI tool for finding clean Cloudflare IPs with rich terminal UI,
quality scoring, TLS analysis, and export to CSV/JSON.

---

## Features vs cf-scanner

| Feature | cf-scanner | CF Scanner Pro |
|---|---|---|
| ICMP ping | ✔ | ✔ |
| TCP 80/443 | ✔ | ✔ |
| HTTP latency | ✔ | ✔ |
| **TLS handshake latency** | ✘ | ✔ |
| **TLS jitter (stability)** | ✘ | ✔ |
| **TLS version detection** | ✘ | ✔ |
| **CF-Ray header check** | ✘ | ✔ |
| **Download speed test** | ✘ | ✔ |
| **Quality score (0-100)** | ✘ | ✔ |
| **Grade (S/A/B/C/D/F)** | ✘ | ✔ |
| **Rich live progress bar** | ✘ | ✔ |
| **Export CSV + JSON + TXT** | TXT only | ✔ |
| **CLI flags (argparse)** | ✘ | ✔ |
| **CIDR direct scan** | ✘ | ✔ |
| **--top N filter** | ✘ | ✔ |
| Concurrent threads | threading | ThreadPoolExecutor |

---

## Install

```bash
git clone https://github.com/S1L3NT3XPL01T/cf-scanner-pro
cd cf-scanner-pro
pip install -r requirements.txt
```

---

## Usage

### Interactive mode (no flags)

```bash
python cf_scanner.py
```
