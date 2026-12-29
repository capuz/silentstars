---
repo: "AllorNothingHQ/shopping-hub"
name: "shopping-hub"
description: "Cross-marketplace product aggregation: crawls AliExpress, Alibaba, DHgate, Banggood, Made-in-China and eBay, matches identical products across them, and compares landed cost. Self-hosted, Docker + Unraid ready."
readmeQualityOk: true
url: "https://github.com/AllorNothingHQ/shopping-hub"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["alibaba", "aliexpress", "docker", "dropshipping", "ecommerce", "price-comparison", "python", "scraper", "self-hosted", "unraid"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-08-31T22:40:28Z"
lastCommitAt: "2026-12-29T18:02:31Z"
lastReleaseAt: "2026-12-20T01:09:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 62
maintainers: ["aon082910"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f705da074ef993c99258ce8fb14636fcc11c3a654eaa20c80df196ac709bd76/AllorNothingHQ/shopping-hub"
---

# Shopping Hub

I wanted one page that shows what a part really costs on AliExpress, Alibaba, 1688, DHgate, LCSC and the rest, without ten open tabs. Shopping Hub crawls those sites, works out which listings are the same item, and puts every site's price, minimum order and shipping in one table, translated to English. eBay and Best Buy prices sit next to them, so I can see whether importing is cheaper than buying here.

Sites that don't ship to the US are marked, and the product page shows what a forwarding agent would add. It runs on my Unraid server on my own network. It doesn't buy anything. Every link opens the seller's page or a forwarding agent's.

Image: [allornothing/shopping-hub](https://hub.docker.com/r/allornothing/shopping-hub) · Source: [AllorNothingHQ/shopping-hub](https://github.com/AllorNothingHQ/shopping-hub)

## Install

**Unraid:** search **shopping-hub** in Apps and keep `--shm-size=1g` in Extra Parameters. The full walkthrough is in `UNRAID.md`.

**Docker:**

```bash
docker run -d --name shopping-hub -p 8000:8000 --shm-size=1g \
  -v ./appdata:/config \
  allornothing/shopping-hub:latest
```
