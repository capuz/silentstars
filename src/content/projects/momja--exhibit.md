---
repo: "momja/Exhibit"
name: "Exhibit"
description: "The personal apps platform for building, using, and sharing software you control."
readmeQualityOk: true
url: "https://github.com/momja/Exhibit"
language: "Go"
languages: ["Go"]
languagePcts: [63]
stars: 22
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-06-16T03:54:03Z"
lastCommitAt: "2026-12-16T08:11:15Z"
lastReleaseAt: "2026-11-24T00:54:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: ["momja"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb452ae67ad4f17209cbf5d891ab3be14f9514c2307de59ae22f67775886ad3b/momja/Exhibit"
---

# Exhibit

> **Warning**
>
> This is in very early development and there will be future breaking changes.
> If you want to start using now, beware there are risks. Do not trust it to persist your data.

Exhibit is a personal gallery for your self-contained web tools. The little HTML micro-apps that can make your life a little better.

Save, organize, search, and re-run single-file HTML+JS tools. Each artifact runs in a sandboxed iframe on an isolated origin with a per-artifact Content Security Policy. State written to `localStorage` syncs through the server, so simple 'serverless' tools share one data state across all your devices (`sessionStorage` stays ephemeral, as it should be).

## iPhone and iPad

[Exhibit for iOS](https://github.com/momja/Exhibit/blob/HEAD/ios/README.md) connects to an HTTPS Exhibit server.
Start with a template or ask the agent for a tool. Review what its native
Home Screen widget can read and change before allowing it on each device.
A tap uses the same saved data as the full tool in the browser. The
[server upgrade guide](https://github.com/momja/Exhibit/blob/HEAD/docs/mobile.md) covers deployment and revocation.
