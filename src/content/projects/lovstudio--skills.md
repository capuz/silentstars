---
repo: "lovstudio/skills"
name: "skills"
description: "Top-level index for the Lovstudio skills ecosystem"
readmeQualityOk: true
url: "https://github.com/lovstudio/skills"
homepage: "https://lovstudio.ai/skills"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [71, 22]
topics: ["agent-skills", "ai-coding-assistant", "cjk", "claude-code", "cursor", "gemini-cli", "markdown-to-docx", "markdown-to-pdf"]
stars: 74
forks: 17
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-02T07:14:57Z"
lastCommitAt: "2026-12-15T15:08:03Z"
lastReleaseAt: "2026-04-12T03:21:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 44
maintainers: ["MarkShawn2020", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4d735d184f49424a61437dbfd13961a0084454b6ca37f9adc62987475817105/lovstudio/skills"
---

---

## 这是什么

本仓库是 Lovstudio 技能生态的**统一总索引**，所有可发现的 Skill 都从这里汇总。
Skill 的实际内容有两种组织方式：直接放在本仓库的 `skills/<name>/` 中，或维护在
`lovstudio/{name}-skill` 这样的独立仓库中。

本仓库包含：

- [`skills.yaml`](https://github.com/lovstudio/skills/blob/HEAD/skills.yaml) — 机器可读清单。每个技能包含两类描述：`description` 是给 Agent 看的英文触发文案，由 CI 自动从各自 GitHub 仓库 description 同步；`tagline_en` / `tagline_zh` 是给人看的中英文一句话简介，由维护者手工填写，也就是下方表格里展示的那一列。
- [`README.md`](https://github.com/lovstudio/skills/blob/HEAD/README.md) / [`README.en.md`](https://github.com/lovstudio/skills/blob/HEAD/README.en.md) — 由清单自动渲染生成。
- [`skills/`](https://github.com/lovstudio/skills/blob/HEAD/skills) — 只包含免费技能的公开镜像，从各自独立仓库同步而来，供安装器和 lovstudio.ai 技能页读取。源码仓库默认私有，这里就是免费技能的公开副本。付费技能的源码在私有仓库，不进入本仓库。

标记为  的技能可以直接安装和使用。标记为  的技能需要登录并用 Credits 兑换；兑换或持有对应 license 的账号才能下载，装好后就是普通文件，没有加密。购买或咨询请扫码关注公众号 **手工川**：

## 技能列表

> **262 个技能** — 232 个免费 + 30 个付费。
