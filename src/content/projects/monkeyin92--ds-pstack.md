---
repo: "monkeyin92/ds-pstack"
name: "ds-pstack"
description: "pstack for DeepSeek Harness: rigorous agent workflows, with every subagent's model chosen from the models you checked. 56 skills, deterministic role routing, zero extra API calls."
readmeQualityOk: true
url: "https://github.com/monkeyin92/ds-pstack"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [71]
topics: ["agent-workflows", "ai-agents", "cordis", "deepseek", "deepseek-harness", "developer-tools", "pstack", "subagents", "dsh-plugin"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-10-20T07:14:19Z"
lastCommitAt: "2026-12-04T04:36:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 50
maintainers: ["monkeyin92", "cursoragent", "hmmsmoon"]
openGraphImageUrl: "https://opengraph.githubassets.com/20856a274eb9ee145e31bd1c33505ad3005837ebe90b34637a264ab8bef8cc8c/monkeyin92/ds-pstack"
---

# ds-pstack

**把 pstack 的 60 个严谨工程 skill 搬到 DeepSeek Harness，子 agent 的模型自动从你勾选的模型里挑，分类不另打一次模型。**

Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack) agent workflows, ported to DeepSeek Harness. Same 60 skills, plus a deterministic router that picks each subagent's model from the models *you* checked.

## 和原版 pstack 有什么不同 / What's different

| | pstack (Cursor) | ds-pstack (DeepSeek Harness) |
| --- | --- | --- |
| Skills | 60 skills, `/poteto-mode` etc. | 同样的 60 个，名字不变 / the same 60, same names |
| 子 agent 模型 / Subagent model | 每个角色写死一个模型 slug / a model slug per role | 按任务意图从你勾选的模型池里自动挑 / routed by task intent from your checked pool |
| 分类开销 / Routing cost | n/a | 确定性规则分类，分类不调用模型 / deterministic classification, no model call |
| 越权 / Pool boundary | n/a | 路由器只从勾选池里选 / the router only selects from the checked pool |

## 快速安装 / Quick install

```
plugin_manager install_bundle github:monkeyin92/ds-pstack#main
```

然后 / then:

1. Settings → Subagent model selection，打开并勾选你想给子 agent 用的模型 / enable it and check the models you want
2. 运行 `/setup-pstack` 选预算 / pick a budget
3. 开干 / go:
