---
repo: "hoooou/my_yml"
name: "my_yml"
description: "Personal-use clash"
originalDescription: "自用clash"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hoooou/my_yml"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 12
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-11-29T17:15:02Z"
lastCommitAt: "2026-12-24T10:46:37Z"
lastReleaseAt: "2022-02-15T04:05:44Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 79
undervaluedScore: 66
maintainers: ["github-actions[bot]", "hoooou"]
openGraphImageUrl: "https://opengraph.githubassets.com/69edc7290cd05877220af844e5e60fe9135552ef2d918edc2fad0b79282fcbe7/hoooou/my_yml"
---

# Clash / v2rayN Node Selection and Testing Notes

Every 6 hours (05:00, 11:00, 17:00 and 23:00 Beijing time), free GitHub Actions fetches public subscriptions, deduplicates them, tests the nodes in the cloud, and generates complete configurations for FlClash and Clash Meta / Mihomo. The goal is nodes whose entry points are reachable, responsive, stable, and have good upload and download speeds. A change in exit IP by itself is not a reason to eliminate a node.

[Latest test summary](#节点检测报告) · [Latest stage statistics JSON](https://github.com/hoooou/my_yml/blob/HEAD/最新检测.json) · [Current subscription statistics JSON](https://github.com/hoooou/my_yml/blob/HEAD/连通性报告.json) · [GitHub Actions](https://github.com/hoooou/my_yml/actions)

## Usage and Groups

Add the remote configuration in your client. Each file below comes with three addresses. The content is identical, so just pick whichever one works on your network.

**Preferred configuration** (use this for daily use; full node list, grouped by region):
