---
repo: "MJorgin/dsh-media-skills"
name: "dsh-media-skills"
description: "DeepSeek Harness Desktop 图像工作台，支持豆包 CLI 生图、本地 Stable Diffusion、作品管理和截图 OCR。DSH plugin for image generation with Doubao CLI or SD WebUI, prompt reuse and screenshot review."
readmeQualityOk: true
url: "https://github.com/MJorgin/dsh-media-skills"
homepage: "https://www.npmjs.com/package/dsh-media-skills"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
topics: ["deepseek-harness", "dsh-plugin", "image-generation", "vision", "agent-skills", "skill", "deepseek", "deepseek-harness-desktop", "deepseek-harness-plugin", "doubao"]
stars: 31
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-14T01:57:40Z"
lastCommitAt: "2026-12-16T02:10:03Z"
lastReleaseAt: "2026-08-24T04:04:38Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 41
maintainers: ["akqwpeter", "MJorgin", "CoderPPX"]
openGraphImageUrl: "https://opengraph.githubassets.com/059033c886f2e255bab26aa346d3d3ef66047752d5bfafe05aaa79b7fba06a0e/MJorgin/dsh-media-skills"
---

# DSH Media Skills

**Generate images in DeepSeek Harness Desktop. Keep each prompt with its picture.**

[**中文指南**](https://github.com/MJorgin/dsh-media-skills/blob/HEAD/docs/lang/README_ZH.md) · 豆包 CLI 生图、本地 Stable Diffusion、作品管理与截图审查

[Install](#install) · [Doubao CLI](#doubao-cli) · [SD WebUI](#local-stable-diffusion) · [Prompts](#paper-boat-prompts) · [Review](#screenshot-review)

## Install

In **DeepSeek Harness Desktop 0.2.1+**, open **Plugins → Add plugin**, choose the official npm registry and enter the package name.

```text
dsh-media-skills
```

Click **Install**, then **turn on the switch** beside the plugin under **Installed plugins**. Open **Images** in the sidebar. You can browse the six bundled examples and import local images without an API key.

Launch Desktop once to initialize the profile, then fully quit the app. If the `dsh` command is available, run the following and reopen Desktop.

```sh
dsh plugin --profile desktop add dsh-media-skills@latest
```
