---
repo: "AshleySama/pocket-memory-agent"
name: "pocket-memory-agent"
description: "A local-first, traceable personal knowledge base for notes and documents, with evidence-grounded Q&A."
readmeQualityOk: true
url: "https://github.com/AshleySama/pocket-memory-agent"
language: "Python"
languages: ["Python"]
languagePcts: [72]
stars: 74
forks: 9
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2026-09-16T04:57:54Z"
lastCommitAt: "2026-11-30T15:19:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 26
maintainers: ["AshleySama"]
openGraphImageUrl: "https://opengraph.githubassets.com/90d1caf5482b066efe7ae3c4d92cdf8956c1f4a1cfeb1e8b5d1515eec7be7081/AshleySama/pocket-memory-agent"
---

# Pocket Memory

Pocket Memory 是一款 Windows 本地个人知识库工具。你可以把笔记和文件放在一起，直接向资料提问，点开引用核对原文，也可以选取几份资料整理成文稿。

当前版本为 **1.1.0**。[查看更新说明](https://github.com/AshleySama/pocket-memory-agent/blob/HEAD/CHANGELOG.md) · [查看产品介绍](https://ashleysama.github.io/pocket-memory-agent/)

## 功能

- **记录与整理**　用页签管理长笔记，用分类、标签和双向链接组织资料。编辑已有笔记时自动保存，草稿箱可用于恢复未提交的内容。
- **导入文件**　支持 TXT、DOCX、XLSX、PDF 和图片，保留原件。搜索可定位到文档的页码、工作表或相应的笔记页签。
- **基于资料提问**　通过全文、关键词和语义检索找到相关段落，在本机生成带引用的回答。点击引用即可回到来源，核对答案所依据的文字。
- **发现关联**　知识图谱展示笔记、标签和双向链接之间的关系。
- **生成资料汇编**　按需选择笔记和文件，限定内容范围，生成可编辑、可导出的 HTML 文稿。
- **处理待办**　从笔记或粘贴的内容中提取行动项，修改并确认后保存。

## 在 Windows 上使用

完整离线包包含本地 4B 模型。将整个压缩包解压到新的可写文件夹，双击 `PocketMemory.exe`。升级前可在“设置 → 数据”导出完整备份，并在新版本中确认笔记和附件均可打开。[安装与更新说明](https://github.com/AshleySama/pocket-memory-agent/blob/HEAD/docs/INSTALL_WINDOWS.md#software-updates)

默认模型是 Qwen3-4B-Instruct-2507 Q4_K_M，资料检索和模型推理都在本机运行。办公笔记本上的首问时间会随硬件、资料长度和模型加载状态变化。涉及金额、期限或例外条件时，可点开引用逐项核对。

## 从源码运行

在 Windows 10/11 x64 上安装 Python 3.11，并为桌面窗口准备 Microsoft Edge WebView2。在 PowerShell 中运行以下命令。

```powershell
git clone https://github.com/AshleySama/pocket-memory-agent.git
cd pocket-memory-agent
.\setup_venv.bat
.\run_dev.bat
```
