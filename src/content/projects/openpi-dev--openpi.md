---
repo: "openpi-dev/openpi"
name: "openpi"
description: "The setup I use for pi. Changes a ton, don't recommend hard copying it, just a taste of what's possible with it"
readmeQualityOk: true
url: "https://github.com/openpi-dev/openpi"
homepage: "https://openpi-dev.github.io/openpi/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 203
forks: 62
openIssues: 107
closedIssues: 246
watchers: 4
contributors: 42
recentReleases: 0
createdAt: "2026-07-27T02:43:58Z"
lastCommitAt: "2026-12-28T07:58:46Z"
lastReleaseAt: "2026-09-08T05:01:39Z"
status: "thriving"
tags: ["community_hub"]
healthScore: 89
undervaluedScore: 30
maintainers: ["tt-a1i", "6iKUN6", "outlier27-cell"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ca3a41224d80d66c7802c6d35291c8ffbcb0ef81469e534754737509644516f/openpi-dev/openpi"
discussionCount: 30
---

OpenPI adds isolated subagents, replay-safe Workflows and a local Web workbench to <a href="https://pi.dev">Pi</a> —<br />
  inside Pi's own sessions, providers, tools, Skills and Trust. Everyday coding stays light; power unfolds when you ask for it.

## Quick start

```bash
pi install npm:@tt-a1i/openpi
```

Restart Pi, or run `/reload` in the current session. Then describe real work — the model decides how to split it:

```text
Spawn subagents to check the login flow and its tests in parallel, each with
file:line evidence, then summarize the findings.
```

```text
Use a workflow to review these modules: collect issues in parallel, verify the
findings, then synthesize what to fix first.
```

```text
Start the dev server in the background with `nohup npm run dev &`, then keep
editing the page; check on it with ordinary process commands when needed.
```

Prefer a browser? Type `/web` in Pi and open the local address printed in the terminal. Web sessions are independent and never take over a terminal conversation. Configure OpenPI itself in plain language with `/openpi-setup`.
