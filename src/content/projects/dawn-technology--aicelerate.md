---
repo: "Dawn-Technology/aicelerate"
name: "aicelerate"
description: "AI Acceleration Repository"
readmeQualityOk: true
url: "https://github.com/Dawn-Technology/aicelerate"
language: "Python"
languages: ["Python"]
languagePcts: [73]
topics: ["agentic", "agentic-workflow", "ai", "copilot", "copilot-cli", "visual-studio-code"]
stars: 14
forks: 6
openIssues: 9
closedIssues: 20
watchers: 5
contributors: 14
recentReleases: 0
createdAt: "2026-04-06T13:14:23Z"
lastCommitAt: "2026-12-29T10:26:51Z"
status: "thriving"
tags: []
healthScore: 85
undervaluedScore: 54
maintainers: ["mroest", "Tim-Dinh", "alexwegeniq"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ce6282970d9c16f198d8565b3a6ff3d39ccf513e564fe8258ac3fa3f2dc2da8/Dawn-Technology/aicelerate"
---

# aicelerate — AI Acceleration Repository

An agent plugin marketplace by Dawn Technology, containing the `aimate` plugin with reusable skills for support in our Assured Delivery Process.

The marketplace also contains the optional `aimate-ios` plugin for native iOS teams. It composes with `aimate` without adding Apple-specific behavior for teams that do not install it. See [`plugins/aimate-ios/README.md`](https://github.com/Dawn-Technology/aicelerate/blob/HEAD/plugins/aimate-ios/README.md).

## Install

Add the marketplace `Dawn-Technology/aicelerate` once, then install the `aimate` plugin. Pick your client:

**GitHub Copilot app**: open **Customize**, add the marketplace through the settings control next to the marketplace dropdown, then find `aimate` under **Browse** and install it.

**GitHub Copilot CLI**: both steps work inside a session.

```
/plugin marketplace add Dawn-Technology/aicelerate
/plugin install aimate@aicelerate
```

**VS Code**: add the marketplace to `settings.json`, then install from the Extensions view. Steps under [Install details](#install-details).
