---
repo: "th3cyb3rguy/osint-recon"
name: "osint-recon"
description: "Passive OSINT Recon: subdomain enumeration, live host discovery, WHOIS, IP geolocation, and takeover/secret scanning from public sources only."
readmeQualityOk: true
url: "https://github.com/th3cyb3rguy/osint-recon"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-08T10:12:25Z"
lastCommitAt: "2026-12-29T17:05:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 8
maintainers: ["th3cyb3rguy"]
openGraphImageUrl: "https://opengraph.githubassets.com/94d217ff72bdb4997317bda677502875dbe9828f5490cbcdca156e7398671756/th3cyb3rguy/osint-recon"
---

OSINT reconnaissance for a single domain, passive by default: subdomain enumeration, WHOIS, IP geolocation, and JavaScript secret scanning from third-party sources. Live host probing and takeover checks connect to the target and only run with `--active`.

## What it does

1. **Subdomain enumeration** — [subfinder](https://github.com/projectdiscovery/subfinder) + certificate transparency logs via [crt.sh](https://crt.sh), merged and deduplicated
2. **Live host discovery** (`--active` only): [httpx](https://github.com/projectdiscovery/httpx) checks each subdomain for status code, title, detected tech, and resolved IP
3. **Subdomain takeover check** (`--active` only): [subzy](https://github.com/PentestPad/subzy) flags dangling CNAMEs and known takeover fingerprints
4. **JS secret scanning**: greps JS files listed by the Wayback Machine. Passive mode downloads the archived copies; `--active` downloads from the live target
5. **WHOIS** — registrar, registrant org, creation/expiry dates
6. **IP geolocation**: sends the discovered IPs to [ip-api.com](https://ip-api.com) in batches. Its free tier is plain HTTP, so this request is not encrypted
