---
repo: "lucca180/itemdb"
name: "itemdb"
description: "itemdb is a database of information about Neopets items. It is built using Next.js, MySQL and Prisma."
readmeQualityOk: true
url: "https://github.com/lucca180/itemdb"
homepage: "https://itemdb.com.br"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["neopets", "nextjs", "reactjs"]
stars: 24
forks: 6
openIssues: 0
closedIssues: 12
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2023-02-27T23:11:14Z"
lastCommitAt: "2026-12-20T17:40:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 68
maintainers: ["lucca180", "t-moedano"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/607410224/e73030f0-bca4-4e15-b4ba-2688fd0ceef9"
postedAt: "2026-08-09T04:51:00.476Z"
---

# itemdb - Neopets Open-Source item database

[itemdb](https://itemdb.com.br/) is an open-source database of Neopets items, prices, lists, and tools.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (React 19, TypeScript)
- **UI:** [Chakra UI v3](https://chakra-ui.com/)
- **Database & ORM:** [MariaDB 11](https://mariadb.org/) with [Prisma 7](https://www.prisma.io/docs)
- **Cache & Rate Limiting:** [Redis](https://redis.io/)
- **Edge & Storage:** [Cloudflare](https://www.cloudflare.com/) (CDN & R2)

## Infrastructure

itemdb runs behind Cloudflare (proxy, CDN, and R2 object storage) across two VPS instances — an **App VPS** running Nginx, Redis, and a blue/green PM2 cluster of Next.js workers, and a **Database VPS** hosting MariaDB 11 and Umami analytics.
