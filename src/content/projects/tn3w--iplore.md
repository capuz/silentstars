---
repo: "tn3w/iplore"
name: "iplore"
description: "Offline IP lookup from one small file: location, ASN, operator and abuse reputation for IPv4 and IPv6. Rust builder and reader, rebuilt weekly from 494 open sources."
readmeQualityOk: true
url: "https://github.com/tn3w/iplore"
homepage: "https://ip.tn3w.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["abuse", "asn", "bgp", "blocklist", "geoip", "geolite2", "ip-database", "ip-geolocation", "ip-lookup", "ip-reputation"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-11-07T08:11:08Z"
lastCommitAt: "2026-12-14T10:04:35Z"
lastReleaseAt: "2026-12-13T20:42:44Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 54
maintainers: ["tn3w", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0210be8a75fdf9700743fd201d0588698f78d06f1af2caebb08af26c6dc0c9a/tn3w/iplore"
discussionCount: 0
---

```sh
cargo install --git https://github.com/tn3w/iplore reader
curl -LO https://github.com/tn3w/iplore/releases/latest/download/iplore-full.ipl

iplore iplore-full.ipl 1.1.1.1
```

```json
{
  "place": {"lat": -33.8679, "lon": 151.2073, "accuracy": 100, "confidence": 60,
    "city": {"name": "Sydney", "timezone": "Australia/Sydney"},
    "country": {"code": "AU", "name": "Australia", "currency": "AUD"}},
  "network": {"asn": 13335, "handle": "CLOUDFLARENET", "prefix": 24, "rpki": "valid",
    "operator": {"company": "Cloudflare, Inc.", "category": "cdn",
      "abuse_email": "abuse@cloudflare.com"}},
  "abuse": {"risk": null, "service": null, "flags": ["anycast"]}
}
```

Quick check and free API without installing anything: [ip.tn3w.dev](https://ip.tn3w.dev/). The `.ipl` files and
the blocklist are also at `https://ip.tn3w.dev/downloads/<file>`.

Missing values are `null`. Reserved addresses (private, loopback, …) answer nothing.
IPv4, IPv6, v4-mapped, `[addr]:port` and `%zone` are accepted (no surrounding whitespace);
anything else is an invalid address (CLI exit 2).
