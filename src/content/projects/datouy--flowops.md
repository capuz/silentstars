---
repo: "datouy/FlowOps"
name: "FlowOps"
description: "YunCe (云策): turn Douyin, Xiaohongshu, and WeChat Channels private messages into a local operations workbench for following up on leads | multi-platform publishing, AI copywriting, unified inbox, lead scoring"
originalDescription: "云策 YunCe：把抖音、小红书、视频号私信变成可跟进线索的本地运营工作台｜多平台发布、AI 文案、统一收件箱、线索评分"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/datouy/FlowOps"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["chinese", "content-marketing", "douyin", "flask", "lead-generation", "playwright", "self-hosted", "social-media", "social-media-automation", "vue"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-10-18T10:36:34Z"
lastCommitAt: "2026-12-21T11:03:02Z"
lastReleaseAt: "2026-12-01T14:20:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 55
maintainers: ["datouy", "Datou"]
openGraphImageUrl: "https://opengraph.githubassets.com/409e9fa952f6e8fae566086314331a96a04b7269699da9a41242b3da18f29647/datouy/FlowOps"
discussionCount: 0
---

# FlowOps (云策)

**A self-hosted multi-platform new media operations workbench**

Account authorization, content production, review and scheduling, multi-platform publishing, result follow-up, direct message and comment handling, and operations data, all in one web application.

[项目简介](#项目简介) · [核心功能](#核心功能) · [平台能力](#平台能力) · [快速开始](#快速开始) · [项目结构](#项目结构)

## Project Overview

FlowOps is a locally deployed system for multi-account new media operations. The interface name is 云策. It is a secondary development based on the open-source project [dreammis/social-auto-upload](https://github.com/dreammis/social-auto-upload). The current repository has moved its focus from browser-based uploads to a single platform into a complete operations workflow.

The system consists of a Vue 3 frontend, a Flask backend, a SQLite local database, and Playwright/Patchright browser automation. Account login state, messages, materials, and runtime data are stored on the local machine by default, and do not depend on cloud accounts or a remote database.
