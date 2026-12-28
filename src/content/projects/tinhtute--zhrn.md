---
repo: "tinhtute/zhrn"
name: "zhrn"
description: "Persona harness for agent building"
readmeQualityOk: true
url: "https://github.com/tinhtute/zhrn"
language: "TypeScript"
languages: ["TypeScript", "Shell"]
languagePcts: [74, 21]
topics: ["agentic", "agentic-workflows", "claude-code", "codex", "harness", "sdlc", "skills", "claude", "harness-engineering"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 67
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-06T13:52:36Z"
lastCommitAt: "2026-12-28T14:29:44Z"
lastReleaseAt: "2026-08-10T02:32:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 66
maintainers: ["claude", "tinhtute"]
openGraphImageUrl: "https://opengraph.githubassets.com/98813f8c350b49999618fa0abe678791b51afbf0f3f651bc79fd1785204acfef/tinhtute/zhrn"
---

# zhrn

Turn a git repository into a legible, agent-ready workspace.

`zhrn` installs a small repository protocol, keeps it updated, and records plan
transitions (`zhrn plan`). The stages also call `zhrn check`, `zhrn git`,
`zhrn pr` and `zhrn runtime`. The repository stays the system of record: zhrn is
not a task database, tracker, orchestrator or runtime. This repo also ships the
SDLC skills and harness agents that read the protocol.

Start with [`AGENTS.md`](https://github.com/tinhtute/zhrn/blob/HEAD/AGENTS.md), then [`.monows/WORKFLOW.md`](https://github.com/tinhtute/zhrn/blob/HEAD/.monows/WORKFLOW.md).

## Give this to a coding agent

Paste into the consumer repository's chat:

```text
Read https://raw.githubusercontent.com/tinhtute/zhrn/master/llm.txt and follow its setup instructions.
```

## Install zhrn

Once per machine (`gh` + `tar`; Linux amd64/arm64, macOS arm64; `zhrn plan` needs
git 2.36 or newer), then in the target repo:

```bash
bash scripts/install-zhrn.sh && zhrn --version
zhrn install            # idempotent; --root <dir> if cwd is elsewhere
```
