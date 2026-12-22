---
repo: "tingfeng347/dsh-vscode-workbench"
name: "dsh-vscode-workbench"
description: "A VS Code-style workbench for DeepSeek Harness: Explorer, Monaco editing, Markdown and PDF preview, full-text search, Git staging and commits, a splittable official terminal, and a built-in or system browser, all in one interface. You can chat with DSH directly from the right side. Themes, layout, and language services are managed in DSH settings."
originalDescription: "DeepSeek Harness 的 VS Code 风格工作台：资源管理器、Monaco 编辑、Markdown 与 PDF 预览、全文搜索、Git 暂存与提交、可分屏的官方终端和内置或系统浏览器都在同一界面，右侧可直接和 DSH 对话，主题、布局与语言服务在 DSH 设置中统一管理。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tingfeng347/dsh-vscode-workbench"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["deepseek-harness", "dsh", "dsh-plugin", "dsh-plugin-market", "vscode-theme", "agent", "git"]
stars: 37
forks: 4
openIssues: 0
closedIssues: 16
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-08-23T15:41:05Z"
lastCommitAt: "2026-12-22T08:56:12Z"
lastReleaseAt: "2026-10-16T03:25:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 42
maintainers: ["tingfeng347", "github-actions[bot]", "yuexihuanchen"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce4bb1da2ac9c9fc582b91dd6e40b053027c2f08141259c77d3b101981e44931/tingfeng347/dsh-vscode-workbench"
---

</p>

The VS Code-style workbench in DeepSeek Harness, integrating editing, search, Git, SSH remote development, terminal, documentation, and web preview.

## Installation

We recommend installing `latest` of DeepSeek Harness from npm. The plugin requires Harness `>=0.2.1-rc.1`.

```bash
npm i -g @deepseek-ai/dsh@latest
dsh plugin --profile web add dsh-vscode-workbench
```

When Harness `0.3.0-rc.4` is first installed through the CLI, the workbench is enabled automatically. Start or restart `dsh web` to use it. If you install through the plugin page or marketplace and see "Enable now", click it, then open "VS Code Workbench" from the DSH sidebar. The official terminal and built-in browser are enabled with the plugin. For upgrading from an older version or resolving a Harness version incompatibility, see [Installation and Upgrade](https://github.com/tingfeng347/dsh-vscode-workbench/blob/main/docs/INSTALL.md).
