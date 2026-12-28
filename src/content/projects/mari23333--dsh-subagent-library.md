---
repo: "MaRi23333/dsh-subagent-library"
name: "dsh-subagent-library"
description: "A named subagent library for DeepSeek Harness. Save common roles, prompts, and models as a roster, then dispatch work by name in conversation. Supports temporarily switching models, and you can also group multiple roles into a team. Named subagent roster for DeepSeek Harness Desktop and Web."
originalDescription: "DeepSeek Harness 的具名子代理库。把常用角色、提示词和模型保存成名册，在对话里按名字派活。支持临时换模型，也可以把多个角色编队。Named subagent roster for DeepSeek Harness Desktop and Web."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MaRi23333/dsh-subagent-library"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["deepseek-harness", "dsh-plugin", "subagent", "ai-agents", "deepseek", "dsh", "llm", "multi-agent", "subagents", "typescript"]
stars: 10
forks: 4
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-22T13:02:04Z"
lastCommitAt: "2026-12-28T14:42:01Z"
lastReleaseAt: "2026-09-24T07:36:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 49
maintainers: ["MaRi23333", "ruali-dev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1342816321/bc2a873c-5f25-4a52-854a-27dfc33c21c6"
---

# dsh-subagent-library

**Chinese | [English](https://github.com/MaRi23333/dsh-subagent-library/blob/HEAD/README.en.md)**

## Subagent Library

Save commonly used subagents in the DeepSeek Harness role roster. Each role has its own name, responsibilities, and prompt. You can specify a model and thinking intensity, or have it follow the main session. Configure once, then name the role directly in a Desktop or Web conversation to dispatch work.

For example, the roster below enables `adversary`. In the main session you can say:

> Have `adversary` review this launch plan and pick out the two assumptions that most need to be confirmed in advance.

The main session uses `list_subagents` to view the roles you have saved, and `delegate` to hand the task to the one you select. The role starts as a native DSH subagent, reports back to the main session when it finishes, and you can keep asking it follow-up questions.

[Install](#安装) · [First Delegation](#第一次委派) · [Temporarily Change the Model](#临时更换模型) · [Optional: Teams](#编队成员与分工) · [Configuration and Migration](#配置与迁移)
