---
repo: "tn3w/iplore"
name: "iplore"
description: "Who is behind an IP address? Offline database, free for commercial use: location, ASN, company, VPN, proxy, Tor and abuse risk for IPv4 and IPv6. New several times a day from 532 sources."
readmeQualityOk: true
url: "https://github.com/tn3w/iplore"
homepage: "https://ip.tn3w.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [66]
topics: ["asn", "blocklist", "geoip", "geolite2", "ip-database", "ip-geolocation", "ip-lookup", "ip-reputation", "ipv4", "ipv6"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-07T08:11:08Z"
lastCommitAt: "2026-12-24T12:29:55Z"
lastReleaseAt: "2026-12-24T12:02:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["tn3w", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1449158134/755dc676-cf3c-45e8-96f8-e2404db6bd95"
discussionCount: 0
---

iplore tells you where an IP address is, who runs it, whether it is a VPN, proxy or Tor exit, and
whether it attacked somebody. All of it is in one 19 MB file on your own machine: no request leaves
it, and there is no limit. A new file comes several times a day.

```sh
cargo install --git https://github.com/tn3w/iplore reader
curl -LO https://github.com/tn3w/iplore/releases/latest/download/iplore-full.ipl

iplore iplore-full.ipl 185.220.101.34
```

```jsonc
{ // shortened
  "place": {"city": {"name": "Brandenburg an der Havel"}, "country": {"code": "DE"},
    "confidence": 65},
  "network": {"asn": 60729, "handle": "TORSERVERS-NET", "prefix": 24, "rpki": "valid",
    "operator": {"company": "Stiftung Erneuerbare Freiheit", "category": "hosting",
      "abuse_email": "abuse@renewablefreedom.org"}},
  "abuse": {"service": "tor_exit_node", "risk": 0.93,
    "threat": "bruteforce", "last_seen_days": 3}
}
```

## Free for commercial use

Companies and everybody else get the same database: no paid edition, no key, no account. Put it into
your product, your firewall or your shop.

In return:
