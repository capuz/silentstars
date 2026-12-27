---
repo: "mxcoppell/pixinsight-connector"
name: "pixinsight-connector"
description: "MCP connector that lets any AI agent operate PixInsight: a toolbox of PixInsight operations, extensible with runtime tool packs"
readmeQualityOk: true
url: "https://github.com/mxcoppell/pixinsight-connector"
homepage: "https://github.com/mxcoppell/pixinsight-connector#readme"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["astrophotography", "mcp", "mcp-server", "model-context-protocol", "pixinsight"]
stars: 11
forks: 4
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-09-24T15:18:18Z"
lastCommitAt: "2026-12-27T18:03:19Z"
lastReleaseAt: "2026-09-28T16:04:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 58
maintainers: ["mxcoppell", "loaff123", "akshay87kumar"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d749d1bcaef7d658520e3e0e30e730cdda3f3bd50de6f94df491661769ad9aa/mxcoppell/pixinsight-connector"
---

# PixInsight Connector

An MCP connector that lets any AI agent operate [PixInsight](https://pixinsight.com): about 80 PixInsight
operations as tools, for chat sessions and the skills that guide them. **New here? Start with the [Quick start](https://github.com/mxcoppell/pixinsight-connector/blob/HEAD/QUICKSTART.md).**

> Community project, not affiliated with or endorsed by Pleiades Astrophoto. PixInsight® is a registered
> trademark of Pleiades Astrophoto S.L.

## The principle: a toolbox, not a pipeline

The connector knows how to **operate** PixInsight, never what makes a **good picture**. No pipeline, no
ordering, no recommended values, no verdicts: every tool takes the values that shape the image as inputs,
and every measurement returns numbers. The knowledge (which tools, in what order, with which values, what
counts as good enough) lives in **skills**: markdown in your own repositories, public or private.
