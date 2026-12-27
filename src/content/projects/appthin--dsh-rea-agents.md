---
repo: "appthin/dsh-rea-agents"
name: "dsh-rea-agents"
description: "REA plugin for DeepSeek Harness. Pinned-version REA for DeepSeek Harness: installs rea-agents locally, starts its MCP server from that pinned copy, and upgrades only when you press Update."
originalDescription: "DeepSeek Harness的REA插件。Pinned-version REA for DeepSeek Harness: installs rea-agents locally, starts its MCP server from that pinned copy, and upgrades only when you press Update."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/appthin/dsh-rea-agents"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugins", "dsh-plugin", "rea", "rea-agent", "rea-agents"]
stars: 12
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-10-17T04:16:42Z"
lastCommitAt: "2026-12-27T18:23:44Z"
lastReleaseAt: "2026-12-27T18:24:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 28
maintainers: ["appthin"]
openGraphImageUrl: "https://opengraph.githubassets.com/9dbde2363a71f6021e625cf571d190f3d69347c264edc685253171a140aaf66a/appthin/dsh-rea-agents"
---

# dsh-rea-agents

[English](https://github.com/appthin/dsh-rea-agents/blob/HEAD/README.en.md) | Chinese | [Changelog](https://github.com/appthin/dsh-rea-agents/blob/HEAD/CHANGELOG.md)

A DeepSeek Harness plugin that pins [REA](https://github.com/morluto/rea) (`rea-agents`) to **one exact version**: it starts the MCP service (207 reverse-analysis tools) from the copy in the profile config, and the version only advances when you press “Update” on the plugin card.

Why pin the version instead of using `npx -y rea-agents@latest`?

- **Results across sessions can't be compared.** A silent upgrade may change tool parameter structures, how Evidence is handled, or default values, and nothing on your side records that it happened.
- **A poisoned version takes effect immediately.** There is no review step and no version to roll back to.
- **"It worked yesterday" can't be falsified.** You can't tell whether the target changed or the tool did.
