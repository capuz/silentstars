---
repo: "coworkerd/coworkerd"
name: "coworkerd"
description: "Self-hosted, multi-tenant Workers cluster built on Cloudflare's open-source workerd. Runs all the untrusted Workers of a platform's tenants, with per-tenant isolation and limits, Durable Objects, D1 and deploys from wrangler projects."
readmeQualityOk: true
url: "https://github.com/coworkerd/coworkerd"
language: "C++"
languages: ["C++"]
languagePcts: [76]
topics: ["cloudflare-workers", "multi-tenant", "sandbox", "serverless", "workerd"]
stars: 5
forks: 1
openIssues: 46
closedIssues: 436
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-19T14:16:25Z"
lastCommitAt: "2026-12-27T10:35:56Z"
lastReleaseAt: "2026-11-14T05:52:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 66
maintainers: ["maslow"]
openGraphImageUrl: "https://opengraph.githubassets.com/8104569dd51b9e3eb529d8afcde30a5b42d8aed12c6434c733303148072d1d7f/coworkerd/coworkerd"
---

# Coworkerd

Coworkerd is a Workers infrastructure layer for platforms, built on Cloudflare's open-source runtime
[workerd](https://github.com/cloudflare/workerd). One cluster runs all the untrusted Workers of one platform: the
platform is the administrator, its users are **tenants**, and each Worker belongs to a tenant (full name
`tenant/Worker`). Code follows the Cloudflare Workers programming model and is executed by workerd with a thin patch
series; Coworkerd adds what a shared, multi-tenant cluster needs around it:
