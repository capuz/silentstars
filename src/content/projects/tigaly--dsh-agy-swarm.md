---
repo: "tigaly/dsh-agy-swarm"
name: "dsh-agy-swarm"
description: "DSH plugin: swarm multi-agent collaboration (three-step team formation on the config page / session panel / coordinator-member communication)"
originalDescription: "DSH 插件：蜂群多 agent 协作（配置页三步建队 / 会话面板 / 协调者-成员通信）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tigaly/dsh-agy-swarm"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-08T10:59:02Z"
lastCommitAt: "2026-12-09T17:15:13Z"
lastReleaseAt: "2026-12-09T16:19:34Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 48
maintainers: ["tigaly"]
openGraphImageUrl: "https://opengraph.githubassets.com/0512ba100ee8c2a699aa3a0813f47b890d51b61ffebf688a9abb7cd7dc0256fd/tigaly/dsh-agy-swarm"
---

# dsh-agy-swarm

Type `/swarm <task>` in a DSH project session, and the current session becomes the coordinator. Executors work in parallel in their own DSH sub-sessions and communicate through a public message board. Every deliverable is handed to a separate verifier, and the coordinator can only call `swarm_finish` to wrap up after receiving all pass conclusions.

## Install on the target machine

Use a DSH Web profile that has a model configured and can chat normally. Copy the release package to the target machine, run the following commands in the package's directory, then reopen the corresponding DSH session. The plugin and browser entry point are both included in the package, so no compilation is needed during installation. [DSH 插件打包与安装](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.5/docs/user/develop/basic/publish.zh.md)

```sh
dsh plugin --profile web add ./dsh-agy-swarm-0.6.3.tgz
dsh --profile web --dump-config
dsh --profile web
```
