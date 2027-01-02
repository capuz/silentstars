---
repo: "DshSoftwareFactory/dsh-software-factory"
name: "dsh-software-factory"
description: "An always-on harness for individual developers AND a software factory for Github repositories. Built on Deepseek Harness, Superagent and Sysbox for sandboxing"
readmeQualityOk: true
url: "https://github.com/DshSoftwareFactory/dsh-software-factory"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [68, 21]
stars: 7
forks: 0
openIssues: 22
closedIssues: 64
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-25T15:28:54Z"
lastCommitAt: "2027-01-02T10:44:27Z"
lastReleaseAt: "2027-01-01T00:11:53Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 57
maintainers: ["louisremi", "louisremi-renovate-dsh-docker[bot]", "lrb-superagent1"]
openGraphImageUrl: "https://opengraph.githubassets.com/920d4b1bfa4a7168bf08bd00d21d3bdc8bdea2eeb3cfd6fc2cbc118846229157/DshSoftwareFactory/dsh-software-factory"
---

# DSH Software Factory

**An always-on harness for individual developers AND a software factory for an entire team.** `ghcr.io/dshsoftwarefactory/dsh-software-factory` is a drop-in
derivative of [runzhliu/deepseek-harness-docker](https://github.com/runzhliu/deepseek-harness-docker),
the community container of [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) with built-in [Superagent](https://github.com/deepseek-ai/dsh-superagent-prototype).
It adds a full developer toolbox, curated
plugins and GitHub sign-in (with self-hosted passkey OIDC as an alternative), changes upstream only where it has to, and
rebuilds itself whenever upstream, a tool or a plugin releases.

## Quick start

```bash
git clone https://github.com/DshSoftwareFactory/dsh-software-factory && cd dsh-software-factory
DSH_WORKSPACE=/abs/path/to/project docker compose up -d
docker compose logs deepseek-harness | grep 'dsh web:'   # open the link it prints
```

Hosts without Landlock (e.g. Unraid), reverse proxies, API key secrets,
running as another user, updating: [docs/install.md](https://github.com/DshSoftwareFactory/dsh-software-factory/blob/HEAD/docs/install.md).
