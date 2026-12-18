---
repo: "kubestellar/console"
name: "console"
description: "World's first fully integrated and fully Automated Kubernetes management and orchestration solution"
readmeQualityOk: true
url: "https://github.com/kubestellar/console"
homepage: "https://console.kubestellar.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [75]
topics: ["ai", "cloud-native", "cncf", "dashboard", "developer-tools", "kubernetes", "kubestellar", "llm", "multi-cluster", "observability"]
stars: 160
forks: 155
openIssues: 19
closedIssues: 12419
watchers: 0
contributors: 119
recentReleases: 0
createdAt: "2026-01-16T06:32:19Z"
lastCommitAt: "2026-12-18T22:00:19Z"
lastReleaseAt: "2026-01-27T05:19:20Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 100
undervaluedScore: 50
maintainers: ["hivecommons-hive[bot]", "kubestellar-prow[bot]", "clubanderson"]
openGraphImageUrl: "https://opengraph.githubassets.com/11a1161ddc038167c0522547d688fd49d0b5098410b727ef5abfe64c94b5ce97/kubestellar/console"
discussionCount: 0
---

# KubeStellar Console

AI-powered multi-cluster Kubernetes dashboard with guided install missions for 250+ CNCF projects.

[Contributing](https://github.com/kubestellar/console/blob/HEAD/CONTRIBUTING.md)

## Try it now (no install)

The fastest way to evaluate the console is the **hosted version** — no Kubernetes cluster, no install, no configuration. Demo data is built in:

> 👉 **[console.kubestellar.io](https://console.kubestellar.io)**

The hosted demo is a self-contained showcase: it serves canned demo data and intentionally **does not** talk to a local agent (`LOCAL_AGENT_HTTP_URL` is disabled in the Netlify build, so the browser cannot reach a kc-agent on your laptop). Use it to explore the UI, browse missions, and test cards without touching your machine. To work against your **own** clusters or use AI features with your own keys, you need to self-host the console — see the next section.
