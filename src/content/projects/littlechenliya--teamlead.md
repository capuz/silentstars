---
repo: "LittleChenLiya/teamlead"
name: "teamlead"
description: "DeepSeek Harness plugin: one goal becomes parallel task lines across sessions. Progress, artifacts and the merged report stay in one conversation, and a run resumes after the host restarts. Give one sentence as a goal, split it into parallel task lines, and finally merge them into a single result."
originalDescription: "DeepSeek Harness plugin: one goal becomes parallel task lines across sessions. Progress, artifacts and the merged report stay in one conversation, and a run resumes after the host restarts. 给一句目标，拆成并行的任务线，最后汇总成一份结果。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LittleChenLiya/teamlead"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["agent", "deepseek-harness", "dsh", "long-running", "dsh-plugin", "agent-orchestration", "autonomous-agent", "multi-agent", "persistent-memory", "superagent"]
stars: 70
forks: 2
openIssues: 3
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-14T05:05:36Z"
lastCommitAt: "2026-12-04T04:37:06Z"
lastReleaseAt: "2026-12-01T04:30:17Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 34
maintainers: ["LittleChenLiya"]
openGraphImageUrl: "https://opengraph.githubassets.com/5676d419a5707a8b276b052a14a84e754101aa74f21ca5cccd888cf1a31f6b1d/LittleChenLiya/teamlead"
---

[English](https://github.com/LittleChenLiya/teamlead/blob/HEAD/README.en.md) | [日本語](https://github.com/LittleChenLiya/teamlead/blob/HEAD/README.ja.md) | [한국어](https://github.com/LittleChenLiya/teamlead/blob/HEAD/README.ko.md) | [Español](https://github.com/LittleChenLiya/teamlead/blob/HEAD/README.es.md)

# teamlead

State in one sentence what needs to be done. It splits the work into several parallel task lines, hands them to several sub-agents to run, and finally merges everything into one report.

It works with or without a host: a standalone command line, the MCP tools for Claude Code / Cursor, and the DeepSeek Harness plugin. All three entry points share the same engine.

## One command

```bash
npx -y @xiangyixie/teamlead run "把 feedback.csv 的反馈归成三类高频问题，再写一页 0.8.0 的发布说明，两份都放进 deliverables/"
```

It works in this order:
