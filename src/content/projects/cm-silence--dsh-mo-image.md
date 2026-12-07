---
repo: "CM-Silence/dsh-mo-image"
name: "dsh-mo-image"
description: "Enables DSH to connect to image generation models and generate images like GPT"
originalDescription: "让DSH能够接入生图模型并像GPT一样生成图片"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/CM-Silence/dsh-mo-image"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin"]
stars: 25
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-28T04:37:41Z"
lastCommitAt: "2026-12-07T10:34:49Z"
lastReleaseAt: "2026-11-22T15:56:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 36
maintainers: ["CM-Silence"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbdf4c8f30dd6a59d7f4f310af02aada681a032cda57143abdfc3aad51166743/CM-Silence/dsh-mo-image"
---

# dsh-mo-image

An image generation plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness). After you configure an image generation model, you can generate new images, edit images using reference images, or keep modifying the previous result in the conversation.

It supports connecting to various image generation and image editing models. You can connect directly to official providers such as OpenAI, Google Gemini, Volcano Ark, and Alibaba Cloud Bailian, connect to a local inference service, or connect to third-party relay services through compatible protocols and custom APIs. ComfyUI supports importing workflows in your own API format.

## Installation

Requires DSH `0.2.1-rc.2` or later. If you have not launched DeepSeek Harness Desktop yet, open it once to initialize the configuration. After fully quitting the desktop app, install from npm in a terminal using the `dsh` command that comes with DSH.

```powershell
dsh plugin --profile desktop add dsh-mo-image
```

When using the web version, replace `desktop` with `web` or the profile you actually use. Reopen DSH and find 'Image Generation Model' under 'Settings'.
