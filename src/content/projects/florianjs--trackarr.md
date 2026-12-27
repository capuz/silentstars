---
repo: "florianjs/trackarr"
name: "trackarr"
description: "Run your own private tracker in less than 5min"
readmeQualityOk: true
url: "https://github.com/florianjs/trackarr"
homepage: "https://florianjs.github.io/trackarr/"
language: "TypeScript"
languages: ["TypeScript", "Vue"]
languagePcts: [55, 27]
topics: ["bittorent", "nuxtjs", "p2p", "torrent", "tracker", "typescript", "vuejs", "rust", "self-hosted", "selfhosted"]
stars: 247
forks: 20
openIssues: 6
closedIssues: 68
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2025-12-29T20:55:36Z"
lastCommitAt: "2026-12-27T12:46:23Z"
lastReleaseAt: "2026-01-08T13:01:37Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 98
undervaluedScore: 40
maintainers: ["florianjs", "Unidarks", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b9d0ebdcb6aa229c9685606cfb24b86a82dd9a815996ab5ebf97269aa9b56d5/florianjs/trackarr"
fundingLinks: ["GITHUB:https://github.com/florianjs"]
discussionCount: 2
---

> **Important**
>
> **Trackarr is independent.** We are not, and never will be, affiliated with any tracker running in production.
>
> This project is for educational purposes, and we support projects that stay within the law. You are responsible for your own tracker and for what is shared on it.
>
> Before you start one, take the time to choose your hosting provider and domain registrar carefully: read their terms of use, and check the laws that apply to you and to them.

## Install

On a Linux server, with `example.com`, `announce.example.com` and `monitoring.example.com` already pointing to it:

```bash
curl -fsSL https://raw.githubusercontent.com/florianjs/trackarr/main/scripts/install.sh -o install.sh
chmod +x install.sh
sudo ./install.sh
```

The script asks for your domains, then sets up Docker, HTTPS, the firewall, the database, the tracker and monitoring. **Register the first account right away**: it becomes the administrator.
