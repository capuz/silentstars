---
repo: "victor-akande/weistack"
name: "weistack"
description: "Emulate Huawei Cloud locally, without cloud costs or dependencies. Securely test APIs, enforce IAM, persist state, inject failures and audit activity. Built for developers, testers and AI agents. Your cloud, your control."
readmeQualityOk: true
url: "https://github.com/victor-akande/weistack"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 7
forks: 1
openIssues: 15
closedIssues: 30
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-10T11:59:09Z"
lastCommitAt: "2026-12-18T22:25:51Z"
lastReleaseAt: "2026-12-08T00:06:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 92
undervaluedScore: 58
maintainers: ["victor-akande", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/00c347ea3911101a6c2f4f8153418859446e221b3bcf6b7ecfe8183b5e5a03cf/victor-akande/weistack"
---

# WeiStack

**Huawei Cloud on your own machine.** WeiStack is a local emulator of core
Huawei Cloud services, for development, tests and CI. Huawei's own
Terraform provider, SDKs and KooCLI work against it unchanged: they keep
the real endpoints and reach WeiStack as an HTTPS proxy, so nothing you run
can reach the real cloud by mistake, and nothing costs money.

```bash
weistack                                 # start it
export HTTPS_PROXY=http://127.0.0.1:8780 # send Huawei Cloud's endpoints to it
terraform apply                          # your real configuration, unchanged
```

WeiStack is an independent project. It is not affiliated with, endorsed
by, or sponsored by Huawei.

## Contents

- [Why WeiStack](#why-weistack)
- [What it emulates](#what-it-emulates)
- [Quick start](#quick-start)
- [Connecting your tools](#connecting-your-tools)
- [Ways to run it](#ways-to-run-it)
- [Examples](#examples)
- [Documentation](#documentation)
- [Upgrades and your data](#upgrades-and-your-data)
- [Security](#security)
- [Contributing](#contributing)
