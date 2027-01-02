---
repo: "smallhoursorg/motel"
name: "motel"
description: "Deploy from git push to a single cheap server, with zero downtime. One Caddy-based binary: reverse proxy, deploy pipeline, rate limiter, page cache and backups, with the server's config and secrets kept in git. No Docker, no SSH keys in CI."
readmeQualityOk: true
url: "https://github.com/smallhoursorg/motel"
homepage: "https://motel.smallhours.org"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["caddy", "deployment", "self-hosted", "zero-downtime", "backup", "gitops", "go", "rate-limiting", "restic", "reverse-proxy"]
stars: 7
forks: 1
openIssues: 46
closedIssues: 99
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-08-16T09:15:44Z"
lastCommitAt: "2027-01-02T10:42:07Z"
lastReleaseAt: "2027-01-02T10:34:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 62
maintainers: ["earthlingdavey", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf30638473d5530e7473b62d52cde099f717ca9710a7157f470aa012e6a83ae3/smallhoursorg/motel"
discussionCount: 0
---

# motel

**Deploy from `git push` to a single cheap server, with zero downtime.**
One package that is your reverse proxy, your deploy pipeline, your rate
limiter, your page cache, and your apps' hourly backups, with its
config and secrets kept in git — for indie hackers, solo devs, and
small businesses running real apps on cheap servers. No Docker, no
Kubernetes, no SSH keys in CI. Powered by
[Caddy](https://caddyserver.com).

For the short tour, see
[motel.smallhours.org](https://motel.smallhours.org): what happens
when you push, the five rules an app follows, and who motel is and
isn't for.

```
git push  →  CI builds app.tar.gz  →  webhook  →  motel swaps it live. Zero downtime.
```

What runs on the box, and what talks to it:
