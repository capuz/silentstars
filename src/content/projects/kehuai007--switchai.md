---
repo: "kehuai007/switchai"
name: "switchai"
description: "cc switch web version, supports real-time switching on the web page"
originalDescription: "cc switch 网页版 支持网页实时切换"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kehuai007/switchai"
language: "Go"
languages: ["Go", "HTML"]
languagePcts: [64, 22]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-03-16T12:35:01Z"
lastCommitAt: "2026-12-29T08:04:46Z"
lastReleaseAt: "2026-12-07T09:24:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 48
maintainers: ["kehuai007"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d30c514cfa6513fe00ffd950851ec09cc165770eb3f42185580ad6b6eb413cf/kehuai007/switchai"
---

# SwitchAI - Claude / OpenAI API Aggregation Gateway

A local multi-provider API aggregation gateway service that supports Anthropic Messages, OpenAI Chat, Responses, and Gemini native upstreams, model routing, token statistics, request history, quota monitoring, 2FA, and more. It provides a unified local endpoint for VSCode Claude Code or other clients.

## Features

### Core Proxy
- 🔄 **Multi-provider management**: Centrally configure multiple upstream APIs in the web interface (different BaseURL / API Key / models / protocols)
- 🎯 **Model routing / mapping**: Declare an independent `user_model → provider_model` mapping table for each server key, supporting an OpenAI-compatible `GET /v1/models` gateway
- 🔁 **Automatic format conversion**: Supports converting Codex to Chat or Messages, and Claude Code to Chat, Responses, or Gemini, covering both streaming (SSE) and non-streaming
- 🛡️ **Retry mechanism**: Automatically retries on 500 / 429 / 529, `overloaded_error` / `rate_limit_error`, and errors containing `try again` / `high traffic` / `overloaded` / `负载较高` (high load) (up to 3 times, with increasing delay)
- 🗜️ **Transparent decompression**: Automatically handles `gzip` /…
