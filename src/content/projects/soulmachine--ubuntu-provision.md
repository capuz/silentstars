---
repo: "soulmachine/ubuntu-provision"
name: "ubuntu-provision"
description: "Ubuntu one-click provisioning"
originalDescription: "Ubuntu 一键装机"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/soulmachine/ubuntu-provision"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [42, 33]
stars: 11
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2016-08-18T20:39:14Z"
lastCommitAt: "2026-11-30T15:21:32Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 79
undervaluedScore: 71
maintainers: ["soulmachine"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d3d9b8abd7fd524c43601afc36631ce7e85eef16837c226be0a860377ca82f2/soulmachine/ubuntu-provision"
---

# Ubuntu Provision

Uses Ansible to automate **Ubuntu** development environment setup. System software is installed via **apt**, language runtimes are handled by mise, and other tools follow their official `curl | sh` install scripts plus global `npm` / `bun` / `uv` packages. The shell is Ubuntu's built-in **bash**, configured with starship, zoxide, fzf, and Omarchy's shell environment.

This repository is the Ubuntu port of the sibling `macbook-provision` (the macOS version), targeting **Ubuntu 26.04 LTS (amd64)** and serving the supermicro and grok-bot machines. The correspondence with upstream (the synced commit and intentionally omitted roles) is documented in the "Upstream" section of `AGENTS.md`. Every intentional difference is recorded in `DECISIONS.md`.
