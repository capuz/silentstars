---
repo: "xiaohuangbo/dsh-root-bridge"
name: "dsh-root-bridge"
description: "Man has as much courage as the land has yield! Adds three permission management modes to DeepSeekharness: a \"request root privileges to execute\" mode, a \"full root mode\", and a \"Fakeroot mode\". Through polkit authentication, the user enters a password in the GUI to grant session-level root privileges."
originalDescription: "人有多大胆，地有多大产！为DeepSeekharness增加三种权限管理模式，“申请root权限执行”模式和“完全root模式”，“Fakeroot模式”，“完全root模式“，通过polkit认证由用户在GUI中输入密码，授予会话级 root 权限。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiaohuangbo/dsh-root-bridge"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin", "dsh-plugin-pack", "dsh-plugins", "npm-package", "dsh"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-10T12:53:12Z"
lastCommitAt: "2026-12-27T15:42:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 30
maintainers: ["xiaohuangbo"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f311a9ac64e34e19b1e881ad11a245afcfe767705f90bc67f1755349aab8ae4/xiaohuangbo/dsh-root-bridge"
discussionCount: 0
---

# dsh-root-bridge · root privilege bridge

**A session-level root privilege bridge for DeepSeek Harness — request approval, full root, and fakeroot modes with sudo / run0 escalation, all driven from the web GUI.**

**A session-level root privilege bridge for DeepSeek Harness: request-based, full root, and Fakeroot modes, with sudo / run0 as the two escalation methods. Approval and password authentication are all handled within the web GUI.**

**Author**: [xiaohuangbo](https://github.com/xiaohuangbo)
**Repo**: <https://github.com/xiaohuangbo/dsh-root-bridge>

---

## What is this

**English** — `dsh-root-bridge` gives every DeepSeek Harness session a configurable root-permission policy:

- **Ask mode** — the model requests root through a `request_root` tool call; a web popup shows the exact command and reason for you to approve or deny, one request at a time.
- **Full root mode** — the whole session runs elevated: every `bash` command is escalated automatically. The first escalation asks for your password in the GUI (polkit).
- **Fakeroot mode** — no password; commands run under `fakeroot` and only *appear* to be root, with no real privileges.
