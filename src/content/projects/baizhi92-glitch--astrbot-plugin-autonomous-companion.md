---
repo: "baizhi92-glitch/astrbot_plugin_autonomous_companion"
name: "astrbot_plugin_autonomous_companion"
description: "Autonomous action: The bot proactively starts conversations, creative work, or tasks every 50–70 minutes. Long-term memory: structured storage, persisted across sessions. Creation management: drafts and final versions of novels, scripts, and poems. Works library: automatically saves text and images created by the bot. Companion integration: deeply integrated with astrbot_plugin_private_companion 🚀 Quick install: Unzip the ZIP into AstrBot/data/plugins/astrbot_plugin_autonomous_companion/, restart AstrBot Web UI, and click \"我只在乎你\" in the left sidebar. Then configure the target QQ number or send /自主 开启 to enable. 📝 Usage commands: Code block /自主 开启 | 关闭 | 状态 | 预览 | 立即"
originalDescription: "自主行动: Bot 每 50-70 分钟主动发起对话、创作或任务 长期记忆: 结构化存储，跨会话持久化 创作管理: 小说/剧本/诗歌草稿与定稿管理 作品库: 自动保存 Bot 创作的文本、图片 陪伴集成: 深度整合 astrbot_plugin_private_companion 🚀 快速安装 解压 ZIP 到 AstrBot/data/plugins/astrbot_plugin_autonomous_companion/ 重启 AstrBot Web UI 左侧点击\"我只在乎你\" 配置目标 QQ 号或发送 /自主 开启 📝 使用命令 代码块   /自主 开启 | 关闭 | 状态 | 预览 | 立即"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/baizhi92-glitch/astrbot_plugin_autonomous_companion"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-11-03T14:24:15Z"
lastCommitAt: "2026-12-28T07:58:58Z"
lastReleaseAt: "2026-12-20T12:16:59Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 53
maintainers: ["baizhi92-glitch"]
openGraphImageUrl: "https://opengraph.githubassets.com/db255947072dd3e3c95e9e54fefcad97c215ed57f763e73a838d002c1607d944/baizhi92-glitch/astrbot_plugin_autonomous_companion"
---

# Love: I Only Care About You

A standalone AstrBot plugin. Roughly every 50–70 minutes throughout the day, it gets an opportunity to act on its own. Based on the current persona, recent conversations, and "我会牢牢记住你" ("I will keep you firmly in memory"), it chooses to chat, create, take tool actions, think later, or stay silent.

## v1.13.42 Remembers what it has said, and can say it again

- When choosing actions and writing messages, she can check the messages she has sent against local time. When you come back and continue chatting, you can still see which messages were sent before you spoke again. Records only show that the platform accepted the send; they cannot tell whether you have read them.
- The timeline is organized by private chat session and persona, using up to 12 send records from the last 48 hours. When the original text is still in the chat, only a short cue is attached. Older records that were not tagged with a persona need the original text and persona context to be verifiable in the current history. Morning reports, manual deliveries, and proactive turns are labeled separately. Multi-part sends and short-term continuations are still counted as one contact.
