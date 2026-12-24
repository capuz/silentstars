---
repo: "wcvjk8tnz8-create/Noxc"
name: "Noxc"
description: "An open-source domain distribution platform that can be self-hosted"
originalDescription: "开源的域名分发平台，可自行部署"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wcvjk8tnz8-create/Noxc"
homepage: "https://nic.299282.xyz"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [79]
stars: 62
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-10-31T10:01:08Z"
lastCommitAt: "2026-12-24T10:48:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 33
maintainers: ["wcvjk8tnz8-create"]
openGraphImageUrl: "https://opengraph.githubassets.com/0020f03f00f77f818d8e5cbfde9b3a8e6db3b102bce5766e27a270dfd1d4310c/wcvjk8tnz8-create/Noxc"
---

# Noxc

**Noxc** — a free, open-source next-generation subdomain distribution and DNS management system.

> The project has been officially renamed to **Noxc**. The `noxc.uk` subdomain is now listed first in the suffix selector and labeled “Recommended”. **The primary domain is still `meoy.top`**, and `ROOT_DOMAIN` and the default Cloudflare Zone (`CF_ZONE_ID`) are unchanged. The “Recommended” label only affects display order. You do not need to replace the Zone ID or reconfigure the primary domain in the site settings. To actually open `noxc.uk` for applications, add that root domain and its Zone configuration in the admin panel.

Frontend: **React 18 + TypeScript + Vite** (single-page application, no hand-written HTML pages across the site). Backend: **TypeScript + Hono on Cloudflare Workers + D1 + KV + R2**. Users apply for `xxx.your-root-domain` themselves. After review is approved, they add DNS records on their own. Each root domain can separately choose to deliver records through the **Cloudflare API** or the **Spaceship DNS API**.
