---
repo: "naodeng/awesome-qa-skills"
name: "awesome-qa-skills"
description: "Bilingual Agent Skills for software testing and QA workflows from requirements through release. Independently installable for Codex, Claude Code, Cursor, and compatible coding agents. Licensed under PolyForm Noncommercial 1.0.0."
readmeQualityOk: true
url: "https://github.com/naodeng/awesome-qa-skills"
homepage: "https://inaodeng.com/qaskills/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["qa-skills", "ai-testing", "agent-skills", "prompt-engineering", "qa", "claude-code", "cursor", "openai-codex", "quality-assurance", "quality-engineering"]
stars: 361
forks: 56
openIssues: 0
closedIssues: 6
watchers: 4
contributors: 13
recentReleases: 10
createdAt: "2026-02-04T10:12:49Z"
lastCommitAt: "2026-12-31T11:26:58Z"
lastReleaseAt: "2026-12-31T07:28:35Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 40
maintainers: ["naodeng", "dependabot[bot]", "Brendan-trustabl"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1149614303/33172da7-feaa-4fc3-b9ea-e4f85ff9b56a"
fundingLinks: ["KO_FI:https://ko-fi.com/naodeng", "BUY_ME_A_COFFEE:https://buymeacoffee.com/naodeng", "THANKS_DEV:https://thanks.dev/naodeng", "CUSTOM:https://inaodeng.com/sponsor/"]
---

# Awesome QA Skills

为 Codex、Cursor、Claude Code 等 AI 工具提供 **317 对中英文测试技能**。可以单独安装一个 Skill 解决当前任务，也可以用工作流组织从需求评审到上线验证的测试活动。

[快速开始](#快速开始) · [按任务选择](#按任务查找-skill) · [典型工作流](#典型工作流) · [全部技能](#完整技能目录) · [社区推荐](#社区推荐的外部-skills) · [安装指南](https://github.com/naodeng/awesome-qa-skills/blob/HEAD/scripts/INSTALL_SKILLS.md)

## 快速开始

推荐用 `npx skills`。需要 Node.js 和 `npx`。按所需语言选择下面一条命令。

### 安装一个中文 Skill

```bash
npx skills add https://github.com/naodeng/awesome-qa-skills/tree/main/skills/zh --skill functional-testing
```

### 安装一个英文 Skill

```bash
npx skills add naodeng/awesome-qa-skills --skill functional-testing
```

同一目标只选一种语言。按提示选择当前项目和使用的 AI 工具，然后在项目目录运行 `npx skills list`，确认列表中有 `functional-testing`。全局安装请用 `npx skills list -g`。

更多工具、语言和安装方式见[安装说明](https://github.com/naodeng/awesome-qa-skills/blob/HEAD/scripts/INSTALL_SKILLS.md)。

### 第一次使用

在刚才选择的工具中输入：

> 请使用 functional-testing 检查登录功能。需求是连续输错密码 5 次后锁定 10 分钟。请给出边界检查、预期结果和待确认的问题。只做设计，不执行测试。

示例输出节选：

| 检查点 | 预期或待确认项 |
| --- | --- |
| 连续输错 4 次 | 尚未达到锁定阈值 |
| 连续输错第 5 次 | 触发锁定，记录开始时间 |
| 锁定后第 9 分钟输入正确密码 | 仍处于锁定期 |
| 锁定满 10 分钟 | 确认解锁方式和计时边界，再确定断言 |

这是测试设计示例。实际通过与否需要运行记录。
