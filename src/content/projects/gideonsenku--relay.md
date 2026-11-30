---
repo: "gideonsenku/Relay"
name: "Relay"
description: "iOS App for BoxJS"
originalDescription: "iOS App for BoxJS"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/gideonsenku/Relay"
language: "Swift"
languages: ["Swift"]
languagePcts: [97]
stars: 224
forks: 15
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2024-07-12T11:08:13Z"
lastCommitAt: "2026-11-30T12:11:32Z"
lastReleaseAt: "2026-11-29T12:17:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 66
undervaluedScore: 24
maintainers: ["gideonsenku"]
openGraphImageUrl: "https://opengraph.githubassets.com/45e85a83ad02c59f752967aa7060f75afd0efd941f1a60762a1e8b73c57cd08a/gideonsenku/Relay"
---

# Relay

一个美观、原生的 BoxJS 管理工具

## 功能特性

- **收藏应用** — 图标网格展示收藏的应用，长按进入编辑模式，拖拽排序
- **应用订阅** — 通过地址、粘贴 JSON 或 `relay://import` 链接添加订阅，支持刷新、删除和拖拽排序
- **应用详情** — 卡片式设置页，支持单选、多选、开关、文本、数字等各类设置项，一键保存和运行脚本
- **会话管理** — 创建、切换、关联多组会话，保存和恢复应用数据，支持导入会话
- **AI 助手** — 接入你自己的模型服务（OpenAI 兼容接口 / Anthropic），用自然语言查询和修改 BoxJS 数据、生成和运行脚本；可发送图片和文件、导出文件，写入和运行类操作需要确认，也可以按操作设为总是允许或总是拒绝
- **全局备份** — 一键备份 / 恢复全部数据，支持 JSON 文件导入导出、重命名和查看详情
- **iCloud 同步** — 备份自动存到 iCloud，换设备或重装代理工具后一键恢复；AI 助手配置、工具权限、头像在设备间同步，API Key 走 iCloud 钥匙串，新设备自动填入 BoxJS 地址
- **全局搜索** — 按名称和 ID 实时模糊搜索应用
- **脚本执行与编辑** — 内置 JavaScript 控制台，运行远程或自定义脚本，查看输出与异常
- **数据查看器** — 查询、浏览和编辑 BoxJS 存储的键值数据，支持模糊搜索和应用标签
- **代理环境切换** — 在首页切换 BoxJS 当前使用的代理工具环境
- **壁纸与主题色** — 跟随 BoxJS 中设置的背景图和主题色，浅色 / 深色外观分别适配
- **数据容错** — 订阅和数据里的字段格式不规范时，按网页端的规则宽松解析，不影响其余内容显示
- **偏好设置** — 通知静默、查询提醒、Surge HTTP-API 等选项
- **意见反馈** — 邮件反馈时自动附上运行日志
- **深色模式与 Liquid Glass** — 完整的深色模式；iOS 26+ 使用 Liquid Glass 与系统导航栏的柔和滚动边缘，低版本自动回退

## 支持的代理工具

| 工具 | 状态 |
|------|------|
| Loon | ✅ |
| Surge | ✅ |
| Shadowrocket | ✅ |
| Quantumult X | ✅ |
| Stash | ✅ |

Relay 通过 HTTP 连接代理工具中运行的 BoxJS，欢迎页内置各工具的 BoxJS 安装指引。
