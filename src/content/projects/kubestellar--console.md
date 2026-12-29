---
repo: "kubestellar/console"
name: "console"
description: "World's first fully integrated and fully Automated Kubernetes management and orchestration solution"
readmeQualityOk: true
url: "https://github.com/kubestellar/console"
homepage: "https://console.kubestellar.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [74]
topics: ["ai", "cloud-native", "cncf", "dashboard", "developer-tools", "kubernetes", "kubestellar", "llm", "multi-cluster", "observability"]
stars: 164
forks: 158
openIssues: 24
closedIssues: 12608
watchers: 0
contributors: 125
recentReleases: 0
createdAt: "2026-01-16T06:32:19Z"
lastCommitAt: "2026-12-29T03:25:17Z"
lastReleaseAt: "2026-01-27T05:19:20Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 100
undervaluedScore: 50
maintainers: ["hivecommons-hive[bot]", "kubestellar-prow[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ea44dbafbb144ecd934e095e114d711ae008bf0a77c79fccfd8bd1eaf7fdc92/kubestellar/console"
discussionCount: 0
---

# KubeStellar Console

AI-powered multi-cluster Kubernetes dashboard with guided install missions for 250+ CNCF projects.

[Contributing](https://github.com/kubestellar/console/blob/HEAD/CONTRIBUTING.md)

## Try it now (no install)

The fastest way to evaluate the console is the **hosted version** — no Kubernetes cluster, no install, no configuration. Demo data is built in:

> 👉 **[console.kubestellar.io](https://console.kubestellar.io)**

The hosted demo is a self-contained showcase: it serves canned demo data and intentionally **does not** talk to a local agent (`LOCAL_AGENT_HTTP_URL` is disabled in the Netlify build, so the browser cannot reach a kc-agent on your laptop). Use it to explore the UI, browse missions, and test cards without touching your machine. To work against your **own** clusters or use AI features with your own keys, you need to self-host the console — see the next section.
