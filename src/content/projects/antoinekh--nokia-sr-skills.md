---
repo: "antoinekh/nokia-sr-skills"
name: "nokia-sr-skills"
description: "IA skill plugin: inspect & operate Nokia SR OS (SROS) and SR Linux - NOS detection, on-demand YANG models, version detection, config formats, CLI/NETCONF/gNMI."
readmeQualityOk: true
url: "https://github.com/antoinekh/nokia-sr-skills"
language: "Shell"
languages: ["Shell", "JavaScript"]
languagePcts: [80, 20]
topics: ["nokia", "skills", "srlinux", "sros", "ia"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-06-04T13:08:29Z"
lastCommitAt: "2026-11-30T14:13:25Z"
lastReleaseAt: "2026-11-30T14:17:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 35
maintainers: ["antoinekh"]
openGraphImageUrl: "https://opengraph.githubassets.com/293e53cf06ad8b1853b3a5ea5b5c5897bed8fc6f16776bf3ec60ae04652e8b73/antoinekh/nokia-sr-skills"
---

# nokia-sr-skills

A skill plugin for Claude Code and OpenCode that teaches the agent how to inspect and operate Nokia's two SR network operating systems - **SR OS** (SROS) and **SR Linux** (SRL): telling the two apart, fetching the right YANG models on demand, reading the software version, understanding each NOS's config formats, and applying NETCONF / MD-CLI / gNMI behaviors. It also points to Nokia's `srpls` language server.

## Install

### Claude Code

```
/plugin marketplace add antoinekh/nokia-sr-skills
/plugin install nokia-sr-skills@antoinekh
```

### OpenCode

OpenCode 2.0.4 and later installs the plugin itself and registers the skill through its plugin API:

```
opencode plugin add github:antoinekh/nokia-sr-skills
```

### Other Agent Skills harnesses

Harnesses that read the [Agent Skills](https://agentskills.io) layout install neither manifest. Link the skill folder into a skill directory they scan, for example `~/.agents/skills`:

```
mkdir -p ~/.agents/skills
ln -s "$PWD/skills/nokia-sr" ~/.agents/skills/nokia-sr
```
