---
repo: "foorgange/astrbot_plugin_emotionai_pro"
name: "astrbot_plugin_emotionai_pro"
description: "AstrBot emotion relationship plugin: gives AI characters affection, intimacy, long-term memory, real-time mood, and progressive relationships."
originalDescription: "AstrBot 情感关系插件：让 AI 角色拥有好感度、亲密度、长期记忆、实时心情与渐进关系。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/foorgange/astrbot_plugin_emotionai_pro"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["astrbot-plugin", "qqbot"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-01T07:51:30Z"
lastCommitAt: "2026-12-16T09:07:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 44
maintainers: ["foorgange"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1d7bf39f95d8acad2351a0526212e4609d3aa462a1f537aea40bfaa9d14a85e/foorgange/astrbot_plugin_emotionai_pro"
---

---

## Introduction

**EmotionAI Pro** is an emotion and relationship plugin for [AstrBot](https://github.com/AstrBotDevs/AstrBot). It maintains affection, intimacy, emotions, and relationship stages before and after conversations, so a character's attitude toward the same person changes naturally as they interact.

It suits group chat interaction, private companionship, roleplay, and story-driven character development. With high affection, the character is more willing to remember details. When affection drops, it becomes colder and more aware of boundaries. The plugin does not take over `system_prompt` and does not rewrite AstrBot conversation history. User state, long-term and short-term memory, and global mood are stored in the plugin's own local JSON files.

> **Note**
>
> Emotional state is a simulation of "numbers + prompts". When the auxiliary LLM is unavailable, it falls back to local logic and does not block the main reply.
