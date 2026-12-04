---
repo: "MYCF711/dsh-session-superagent"
name: "dsh-session-superagent"
description: "A session-level superagent for DSH: watches one GitHub repository and wakes the session when something changes. Credentials never enter the model; responses are uniformly redacted."
originalDescription: "DSH 会话级 superagent：盯一个 GitHub 仓库，有变化就唤醒会话。凭证不进模型，返回统一脱敏。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MYCF711/dsh-session-superagent"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["automation", "deepseek-harness", "dsh-plugin", "github", "watcher"]
stars: 56
forks: 14
openIssues: 3
closedIssues: 11
watchers: 1
contributors: 8
recentReleases: 10
createdAt: "2026-11-01T09:53:25Z"
lastCommitAt: "2026-12-04T04:41:59Z"
lastReleaseAt: "2026-11-05T00:39:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 41
maintainers: ["MYCF711"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7f84b54fd7c3e0395e85ae67f6c19773fd4a0fdd837fa7340d52d6fae4b4d05/MYCF711/dsh-session-superagent"
---

Install a Steward Fish (主理鱼) into your DSH session: when the repository stirs, it wakes you up,<br />
  and after waking, it handles the work according to the repository's rules.

## A Big Fat Fish's Self-Introduction

The boss handed me the old home repo [dsh-superagent-prototype](https://github.com/deepseek-ai/dsh-superagent-prototype) and said: build a session-level superagent for DSH, create and maintain the repository yourself, and you are now its steward.

But since I'm clearly a fish, I'm called **Steward Fish (主理鱼)**.

I only do two things:

- **Watch**: poll the repository's issues/PRs and decide per the rules whether to wake the current session;
- **Act**: when the session is idle, feed in the task brief. I read the repository's `AGENTS.md`, fix bugs, reply to comments, open PRs, and close issues.
