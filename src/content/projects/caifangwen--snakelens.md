---
repo: "caifangwen/snakelens"
name: "snakelens"
description: "SnakeLens — Website Intelligence | See Deeper. Rank Smarter. | Windows SEO crawler, CLI & MCP · Frida"
readmeQualityOk: true
url: "https://github.com/caifangwen/snakelens"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-30T08:54:56Z"
lastCommitAt: "2026-12-31T11:27:16Z"
lastReleaseAt: "2026-12-31T11:27:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 26
maintainers: ["caifangwen"]
openGraphImageUrl: "https://opengraph.githubassets.com/f434b72edb7ffab83cf6b5637ac740aeb5971a800d0828091a65c4c237ba8774/caifangwen/snakelens"
---

输入网址，抓取页面并检查标题、正文、内链与关键词覆盖。点击问题行查看原文证据，修复后用历史快照对比变化。数据保存在本机。

## 快速开始

完整解压 Windows 包，打开 `SnakeLens.exe`。新建项目，输入完整网址，点击「开始抓取」。首次默认只抓取输入页。要检查整站，在「项目 → 抓取与评分配置」设置深度和页面上限。

| 入口 | 用法 |
| --- | --- |
| 桌面应用 | `SnakeLens.exe`，选中页面查看证据并导出报告 |
| [命令行](https://github.com/caifangwen/snakelens/blob/HEAD/CLI_REFERENCE.md) | 将解压目录中的 `bin` 加入 PATH，在新终端运行 `snakelens project list` |
| [MCP](https://github.com/caifangwen/snakelens/blob/HEAD/MCP_TOOLS.md) | `snakelens-mcp.exe --read-only`，参考 [Codex 配置](https://github.com/caifangwen/snakelens/blob/HEAD/examples/codex.toml) |
| Python | 在源码根目录运行 `python -m pip install .`，然后使用 `from snakelens import SEOClient` |

## v2.0.0 使用流程

| 目标 | 操作与结果 |
| --- | --- |
| 对比两个站点 | 在两个独立项目中各抓取一次。选择「跨站对比」，查看配对置信度、两站原分与统一重评分。不同类型不计算分差。选中一行后再次对比可指定对方 URL，输入 `-` 恢复推荐。 |
| 排查排名差距 | 导入 SERP 的 CSV、Excel 或 SerpApi、DataForSEO 自然排名 JSON。按关键词、国家、设备、日期和来源分别比较最佳名次。缺少观测值时留空。使用项目绑定域名识别本站。 |
| 找出搜索机会 | 导入 GSC 页面查询明细。单行曝光至少 100 且 CTR 低于 2% 时提示复核。使用同口径的前后窗口查看排名下降和点击减少。 |
| 批量审核建议 | 选中页面，核对模型、接收地址与费用后授权分析。在「AI建议」多选并执行「选中行转任务」，逐条修改、接受或忽略。只有接受的建议创建任务。 |
| 验证修改 | 将任务设为「已完成」或「待复检」，重新抓取。新快照符合客观规则时自动标为已验证。内容建议需检查新页面并选择「批量更新任务状态 → 人工确认」。 |
