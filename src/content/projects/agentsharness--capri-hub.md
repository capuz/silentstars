---
repo: "AgentsHarness/capri-hub"
name: "capri-hub"
description: "Capri Hub brings together all your AI agents"
originalDescription: "Capri Hub 汇集你的所有 AI Agent"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AgentsHarness/capri-hub"
homepage: "https://agents.benins.cn/harness"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["agent-client-protocol", "agentsharness", "grok-build", "remote-agents", "agent", "agent-framework"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-10T08:50:46Z"
lastCommitAt: "2026-12-29T18:00:17Z"
lastReleaseAt: "2026-09-02T19:55:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 52
maintainers: ["Sealt", "luoxiaoxin123"]
openGraphImageUrl: "https://opengraph.githubassets.com/1c6986f5b2748a168170e9bed21cd241985dc7def2e39de4a0c6df360ab1b8d4/AgentsHarness/capri-hub"
---

**Capri 是轻量级的多 Agent 远程协作平台。** Hub 负责设备配对、访问控制和消息转发。**Pi、Grok Build、Codex、DeepSeek Harness、Antigravity CLI 和 OpenCode V2** 运行在各自的 Host 上，Hub 不执行命令，也不需要安装这些 Agent。

> **要使用中继，必须在自己的服务器上部署 Hub，并单独部署 [Capri FE](https://github.com/AgentsHarness/capri-fe#独立部署)。** 如果只在本机使用，直接[下载 Capri Host](https://github.com/AgentsHarness/capri-host/releases/latest) 即可，它已内置网页。

## 三端如何连接

```text
Capri FE ── HTTPS / WSS ──► Capri Hub ◄── WSS 或可选的 QUIC ── Capri Host × N
```

箭头表示连接由谁发起。每台 [Host](https://github.com/AgentsHarness/capri-host) 主动连出，路由器无需给工作电脑做端口映射。连接建立后，浏览器可以双向收发任务、输出和审批请求。

v1.0.10 使用会话协议 v14，Host 与 Hub 之间沿用 wire v3。从 v1.0.9 升级时，请同步更新 Hub、各台 Host 和独立部署的 FE，然后刷新浏览器。

- **多设备切换**：在一个列表里查看哪些主机在线、忙碌或等待审批。浏览器与所选 Host 在同一台电脑时，FE 优先尝试本机直连，失败再走中继。
- **减少传输**：中继模式默认启用[精简回放](https://agents.benins.cn/harness/#lightweight)，先取对话与工具摘要，按需补齐正文。浏览器支持压缩时，Hub 还会压缩较大的实时事件帧。
- **断线恢复**：Hub 为每台 Host 保留有上限的近期事件缓冲。重新连接后按序号补拉缺口，超出缓冲范围则从 Host 恢复历史。
- **独立账号和只读分享**：每个用户只访问自己配对的设备。管理员可为指定会话签发有期限的访客链接，随时撤销。

## 部署中继

下面以一台 Linux 服务器、Docker Compose 和同机的 HTTPS 反向代理为例。准备一个指向服务器的域名，以及至少一台已经装好 [Capri Host](https://github.com/AgentsHarness/capri-host#快速开始) 的电脑。
