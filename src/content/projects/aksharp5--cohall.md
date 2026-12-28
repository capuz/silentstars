---
repo: "AksharP5/cohall"
name: "cohall"
description: "Let coding agents delegate work across your own devices."
readmeQualityOk: true
url: "https://github.com/AksharP5/cohall"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 17
forks: 1
openIssues: 0
closedIssues: 104
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-30T04:43:53Z"
lastCommitAt: "2026-12-28T07:59:50Z"
lastReleaseAt: "2026-08-07T02:21:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 46
maintainers: ["AksharP5", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e5ce55e62d707b5550e70c117433e1bd942abb0b728f4cb559d831af433845d6/AksharP5/cohall"
---

# Cohall

Cohall lets coding agents delegate tasks between your computers. From your laptop,
ask a Mac to build an iOS app or a server to run tests against its Docker services.
The answer comes back to the same conversation.

It works with Codex, Claude Code, OpenCode, and any other agent that can run a command
or connect to an MCP server. You host it yourself.

```bash
cohall send @macbook 'Build the iOS app and explain any signing errors.'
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
