---
repo: "rsfree/xhx2api"
name: "xhx2api"
description: "Xiaohuanxiong (office-raccoon) protocol-compatible gateway: OpenAI / Anthropic / Responses / image generation + account pool + operations panel"
originalDescription: "小浣熊（office-raccoon）协议兼容网关：OpenAI / Anthropic / Responses / 生图 + 账号池 + 运维面板"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rsfree/xhx2api"
language: "Go"
languages: ["Go"]
languagePcts: [82]
stars: 10
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-26T10:46:07Z"
lastCommitAt: "2026-12-16T09:09:21Z"
lastReleaseAt: "2026-11-23T08:29:00Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 45
maintainers: ["yuanjie-ai", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/041c4a6f5cec82957be68b162d521ca04e71a9927e73008395ed39a291921b14/rsfree/xhx2api"
---

# xhx2api — Xiaohuanxiong multi-account gateway

Wraps the login session of SenseTime's Xiaohuanxiong (`xiaohuanxiong.com`) web and desktop clients into a local, **protocol-compatible** model gateway: account pool rotation, automatic renewal, daily check-in, credit reconciliation, and a web panel, all shipped as a single binary.

- **OpenAI SDK / curl** → `POST /v1/chat/completions`
- **Claude Code / Anthropic SDK** → `POST /v1/messages` (including `count_tokens`)
- **Codex / new-generation agents** → `POST /v1/responses`
- **Text-to-image** → `POST /v1/images/generations` (JSON, accepts only `prompt`, consistent with OpenAI).
- **Image-to-image / multi-image (OpenAI Images)** → `POST /v1/images/edits`.
  `image` accepts three forms: **a single string**, **an array of strings**, or **`null`** (meaning no image).
  Each element can be an **http(s) URL**, a **data URI**, or **bare base64** (including URL-safe and unpadded variants).
  Links pointing to this gateway's `/v1/images/<id>` are **read directly from disk** and no outbound request is made.
