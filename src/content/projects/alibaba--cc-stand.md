---
repo: "alibaba/cc-stand"
name: "cc-stand"
description: "cc-stand is an open-source personal digital stand-in workstation for DingTalk. Without adding a group bot, local AI agents such as Claude Code, Codex, and Qoder follow up on conversations through DingTalk DWS and draft replies in your voice. By default, you approve them, and you can take over at any time."
originalDescription: "cc-stand 是开源的钉钉个人数字替身工作台。无需添加群机器人，Claude Code、Codex、Qoder 等本机 AI Agent 通过钉钉 DWS 跟进会话，用你的口吻起草回复。默认由你审批，也可随时接管。 An open-source personal digital stand-in for DingTalk. Local AI agents draft replies in your voice. You review them before sending by default."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/alibaba/cc-stand"
homepage: "https://alibaba.github.io/cc-stand/"
language: "Go"
languages: ["Go"]
languagePcts: [84]
topics: ["acp", "ai-agent", "ai-assistant", "claude-code", "codex", "cursor", "dingtalk", "dws", "golang", "human-in-the-loop"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 32
recentReleases: 1
createdAt: "2026-11-09T03:42:53Z"
lastCommitAt: "2026-12-15T08:48:02Z"
lastReleaseAt: "2026-12-15T09:12:20Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 15
maintainers: ["XinhhD", "dark2momo"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca8fe5a0858917e59ebca32f60b5921378d531b91ff3362fde8db1456b19add7/alibaba/cc-stand"
discussionCount: 0
---

# cc-stand · DingTalk Personal Digital Stand-in Workstation (No Group Bot Required)

cc-stand connects to your personal DingTalk account through the official DingTalk DWS CLI, so local AI agents such as Claude Code, Codex, and Qoder can follow up on one-on-one and group chats and draft replies in your voice. **By default, it waits for your confirmation before sending anything as you.**

## Who It's For

| Your role | DingTalk messages you receive | What the AI assistant can do first |
|---|---|---|
| Engineer | "Could you help take a look at this change?" | Check the changes in an authorized code repository and list the points that need your review. |
| HR | "What do we need to bring for next week's onboarding?" | Organize a list of materials from the onboarding guide you provide, and leave items that need confirmation for you. |
| Operations | "Why does event registration keep failing?" | Draft follow-up questions using group chat context, and remind the other person to include a screenshot of the error. |
