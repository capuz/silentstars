---
repo: "NickYangSX/chat-audit-mcp"
name: "chat-audit-mcp"
description: "Read-only local chat export MCP server with five-gate completeness evidence, built on the standalone evidence-mcp protocol"
readmeQualityOk: true
url: "https://github.com/NickYangSX/chat-audit-mcp"
homepage: "https://pypi.org/project/chat-audit-mcp/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "chat-parser", "local-first", "mcp", "privacy", "prompt-injection", "audit", "completeness", "data-integrity", "evidence"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-28T13:33:58Z"
lastCommitAt: "2026-12-27T15:29:31Z"
lastReleaseAt: "2026-12-08T11:14:49Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 59
maintainers: ["NickYangSX"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bc3df7d413cd9b8371fa9d338ad8a9563f13a9f4e7d2933e691902057e1e78e/NickYangSX/chat-audit-mcp"
---

# chat-audit-mcp

**本地读取你导出的聊天记录，让 MCP Agent 按时间检索，并返回消息来源和完整性状态。**

**0.5.2** · 维护模式 · **evidence-mcp 0.1.0**

[English version](#english-version) · [完整配置教程](https://github.com/NickYangSX/chat-audit-mcp/blob/HEAD/docs/quickstart.md) · [隐私说明](https://github.com/NickYangSX/chat-audit-mcp/blob/HEAD/PRIVACY.md) · [变更记录](https://github.com/NickYangSX/chat-audit-mcp/blob/HEAD/CHANGELOG.md)

## 本仓库包含两个包

| 包 | 角色 | 当前版本 |
| --- | --- | --- |
| `evidence-mcp` | 可独立采用的证据完整性与验证协议 | 0.1.0（PyPI） |
| `chat-audit-mcp` | 聊天审计与检索 MCP 服务器；协议的参考适配器 | 0.5.2（PyPI） |

`evidence-mcp` 是 `chat-audit-mcp` 的运行时依赖，但它可独立安装与采用，不限于聊天场景。协议阅读路径见[协议导航](https://github.com/NickYangSX/chat-audit-mcp/blob/HEAD/PROTOCOL.md)。

## 5 分钟跑通

需要 Python 3.11+、支持 MCP stdio 的客户端，以及一份本地聊天导出文件。

### 1. 安装

    python -m pip install chat-audit-mcp

### 2. 配置 MCP 客户端

把下面配置加入客户端的 MCP 设置。将路径和会话信息替换成自己的值：
