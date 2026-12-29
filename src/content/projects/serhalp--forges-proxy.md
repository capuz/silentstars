---
repo: "serhalp/forges-proxy"
name: "forges-proxy"
description: "Self-hostable private caching proxy & credential broker for 16+ code forges. Deploy anywhere."
readmeQualityOk: true
url: "https://github.com/serhalp/forges-proxy"
homepage: "https://forges-proxy-server-demo.netlify.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["credential-broker", "gateway", "github", "gitlab", "proxy", "tangled"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-07T17:09:25Z"
lastCommitAt: "2026-12-29T13:53:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 38
maintainers: ["serhalp", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8709218c4a1eae58c13d072241bb455e3cc5c48d43c23a97955e761ad144727/serhalp/forges-proxy"
---

# forges-proxy

A self-hosted HTTP proxy and credential broker for [`forges`](https://forges.link). It holds your
forge tokens, caches public reads at the CDN, and exposes a single HTTP API across all configured
forges.

## Use cases

- Calling `forges` from non-JS languages over HTTP, either as a sidecar or a shared gateway.
- Sharing forge credentials and pooling rate limits behind a single cache for internal tools, bots,
  and CI jobs.
- Public read-only apps like [npmx](https://npmx.dev), where many readers query multiple forges
  through a shared CDN cache.
- Browsers and sandboxes with strict CSP or egress allowlists that need to reach arbitrary forge
  hosts (such as Tangled user servers and knots, self-hosted instances, or Radicle nodes).
- Giving AI agents forge access without exposing raw forge tokens.
