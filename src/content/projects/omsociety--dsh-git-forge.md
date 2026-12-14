---
repo: "OMSociety/dsh-git-forge"
name: "dsh-git-forge"
description: "DSH plugin: Git credential and push permission management. Authorizes accounts per project, restricts the hosts they can push to, and keeps tokens only on the host side."
originalDescription: "DSH 插件：Git 凭据与推送权限管理，按项目授权账号、限定可推送的 host，token 只留在宿主侧。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/OMSociety/dsh-git-forge"
homepage: "https://www.npmjs.com/package/dsh-git-forge"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin", "deepseek-harness", "dsh", "credentials", "git", "security"]
stars: 8
forks: 4
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 7
createdAt: "2026-09-11T07:38:43Z"
lastCommitAt: "2026-12-14T09:51:50Z"
lastReleaseAt: "2026-12-13T12:12:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 70
maintainers: ["OMSociety", "thirsty5034", "morangsu"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f59f55b02332fa6b3a24b0cb9d1f64cf4229cac4ebe35b828a439de7659a485/OMSociety/dsh-git-forge"
---

## What is this

**DSH Git Forge** is a community plugin for [DeepSeek Harness](https://github.com/deepseek-ai/dsh). Manage accounts, workspace authorization, and push policy in 'Git Credentials' in the right sidebar.

It handles two things:

- **Authorization by account**: You choose which accounts this workspace may use. HTTPS `git fetch` / `git push` run in the local agent shell are matched to an authorized account by the credential helper, based on the target domain.
- **Preflight by domain**: When preflight is enabled, the host checks the target domain of `git push`, `git remote add`, and `git remote set-url` when they are called directly from the Bash and PowerShell tools (including named variants such as `build_bash` and `ops_bash`). Passing the check does not mean the account has write access to every repository under that domain.

The plugin provides HTTPS credentials only to the local DSH agent shell. It does not take over SSH or `gh auth`, and it does not forward credentials to remote execution hosts.

## Effect

## Installation

**Install from npm**
