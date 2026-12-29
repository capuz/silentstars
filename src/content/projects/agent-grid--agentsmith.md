---
repo: "agent-grid/agentsmith"
name: "agentsmith"
description: "😎 Your own CI runner fleet 📊 One dashboard for it all 🔥 Warm caches, no VM boot 💸 No per‑minute bills"
readmeQualityOk: true
url: "https://github.com/agent-grid/agentsmith"
homepage: "https://agentgrid.sh/agentsmith"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["ai-agents", "ci-cd", "dashboard", "devops", "fleet-management", "github-actions", "github-actions-runner", "golang", "mcp", "self-hosted-runner"]
stars: 42
forks: 6
openIssues: 229
closedIssues: 273
watchers: 1
contributors: 6
recentReleases: 4
createdAt: "2026-11-20T21:40:57Z"
lastCommitAt: "2026-12-29T17:33:46Z"
lastReleaseAt: "2026-12-29T06:11:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 43
maintainers: ["agentgrid-ai[bot]", "yagudaev"]
openGraphImageUrl: "https://opengraph.githubassets.com/e5f6e80edd3951af9df3e4b60b0bf7db6a419d9cfef56d05ad9aa0fbb44e3733/agent-grid/agentsmith"
discussionCount: 0
---

> **Status: v0, early.** It works on a real fleet. Expect rough edges, and changes to flags and the API between releases. Bug reports are welcome.

## 💡 Why we built this

- **We paid over $1,000 a month for CI** on 4-vCPU hosted runners.
- **AI agents open pull requests around the clock,** so CI minutes climb without anyone noticing. We now run up to about 12,000 CI minutes a day.
- **We pay $0 a month for CI today:** a Mac mini we already owned, plus 4 cloud VMs covered by startup credits. Without credits, those VMs would list at about $640 a month, still far below the $2.1–4.4K the same minutes cost at GitHub's Linux 4-core rate.
- **A Mac mini we already owned does the most work, at no extra cost.**

> 💡 **Tip:** startup cloud credit programs (Azure, AWS, Google Cloud) can cover cloud VMs at first; ours run on credits today. Owned hardware is still the better long-term deal.

**What's next:** more Mac minis. Owned hardware is the cheapest way to absorb CI peaks and cut queue time.

## CI benchmarks

The same GitHub Actions release job finished **81 seconds sooner** on a self-hosted Mac mini and **18 seconds sooner** on a shared Azure VM than on GitHub-hosted Linux.
