---
repo: "a1461750564/claude-vps-mac"
name: "claude-vps-mac"
description: "Claude Code on a VPS with local Mac projects: deployment scripts, architecture, setup and operating experience."
originalDescription: "Claude Code on a VPS with local Mac projects: deployment scripts, architecture, setup and operating experience."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/a1461750564/claude-vps-mac"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-10-13T08:35:56Z"
lastCommitAt: "2026-12-25T10:58:44Z"
lastReleaseAt: "2026-12-25T10:33:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 56
maintainers: ["a1461750564"]
openGraphImageUrl: "https://opengraph.githubassets.com/4129b538930045a14e61a0eb1d5eacaf28832f1f44234e532cfd9d0e92f4e690/a1461750564/claude-vps-mac"
---

# claude-vps-mac

**Run the official Claude Code on a VPS, and edit code and run tests on a Mac.**

Type `claude` in your project directory on the Mac. Model requests are sent from the VPS, and file changes are written directly to the local workspace. You can keep using your familiar editor to review diffs, with no need to sync the repository or reinstall project dependencies on the VPS.

[Installation](#安装) · [Daily use](#日常使用) · [Permissions and privacy](#权限与隐私) · [Upgrade](#升级到-v131) · [Architecture](https://github.com/a1461750564/claude-vps-mac/blob/HEAD/docs/architecture.md) · [Changelog](https://github.com/a1461750564/claude-vps-mac/blob/HEAD/CHANGELOG.md)

## How it works

The Mac connects to the VPS over a Tailscale private network, and the terminal supports SSH and Mosh. The VPS then accesses the current project on the Mac through a restricted SSH connection.

| Operation | Where it runs |
| --- | --- |
| Claude Code login, session records, and model requests | VPS |
| Bash, Git, Glob, Grep | Project commands run on the Mac by default |
| Read, Edit, Write | Tools run on the VPS and read and write the original files on the Mac via SSHFS |
