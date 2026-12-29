---
repo: "AksharP5/cohall"
name: "cohall"
description: "Let coding agents delegate work across your own devices."
readmeQualityOk: true
url: "https://github.com/AksharP5/cohall"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 20
forks: 2
openIssues: 0
closedIssues: 104
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-30T04:43:53Z"
lastCommitAt: "2026-12-29T05:31:35Z"
lastReleaseAt: "2026-08-07T02:21:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 45
maintainers: ["AksharP5", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6b391521bcf10286dc707ef11deb4ad529df3ee76ecaa762f7c241c82032e04/AksharP5/cohall"
---

# Cohall

Cohall lets coding agents delegate tasks between your computers. From your laptop,
ask a Mac to build an iOS app or a server to run tests against its Docker services.
Your agent can wait for the answer or pick it up later from the inbox.

It works with Codex, Claude Code, OpenCode, and any other agent that can run a command
or connect to an MCP server. You host it yourself.

```bash
cohall send "@macbook" "Build the iOS app and explain any signing errors."
```

https://github.com/user-attachments/assets/7db8ebb2-da77-484f-bba9-703a44f95f4a

Music: ["Hang Low" by Rewob (feat. DustyZonda)](https://ccmixter.org/files/rewob/69753),
including ["Hang Low a capella - Ashes and Dreams - main vox" by DustyZonda (feat. Liv Mircea)](https://ccmixter.org/files/DustyZonda/60053).
Both licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
Trimmed and mixed for this video.

## How it works

```text
      Your agent
 (Cohall skill or MCP)
          |
     Cohall relay
      /        \
    Mac       Linux server
  worker         worker
 Xcode, browser  Docker, repos
```
