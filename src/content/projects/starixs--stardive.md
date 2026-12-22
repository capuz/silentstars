---
repo: "starixs/StarDive"
name: "StarDive"
description: "StarDive · Voice control for Mac in Chinese. A Mac voice assistant built on Freefall, powered by ByteDance's Doubao Seed. It can view the screen, give guidance, rehearse, click, and type. Positioned as a counterpart to OpenAI Skydive. Mandarin voice agent for macOS with Doubao Seed 2.2 Turbo for screen understanding and computer use. Source code is public; new additions are limited to non-commercial use."
originalDescription: "StarDive · 用中文语音控制 Mac。基于 Freefall 的 Mac 语音助手，接入字节豆包 Seed，可看屏幕、指导、预演、点击与输入。对标 OpenAI Skydive。Mandarin voice agent for macOS with Doubao Seed 2.2 Turbo for screen understanding and computer use. 源码公开，新增部分限非商用。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/starixs/StarDive"
homepage: "https://starixs.github.io/StarDive/"
language: "Python"
languages: ["Python", "Swift"]
languagePcts: [56, 27]
topics: ["ai-agent", "bytedance", "chinese", "computer-use", "desktop-agent", "doubao", "freefall", "macos", "python", "screen-understanding"]
stars: 162
forks: 16
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 169
recentReleases: 8
createdAt: "2026-12-16T02:20:42Z"
lastCommitAt: "2026-12-22T12:46:09Z"
lastReleaseAt: "2026-12-22T09:07:50Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 32
maintainers: ["jiangjiangshishi123"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5d0fb58b6a329309b0d4978a950dd6421870fc7b73fe3de1def6662242e2a98/starixs/StarDive"
---

**StarDive 0.0.14** is maintained by [Starixs](https://github.com/starixs/StarDive). The macOS client supports push-to-talk in Chinese, continuous voice, on-screen guidance, and authorized desktop actions. Windows and Linux get desktop and command-line clients. The desktop installer, CLI, and MCP all sign in through a **Starixs (锐识) account**, are billed by credits, and require no third-party API keys to be configured.

In Guide mode, wait for Agent Island to show "Listening (正在听)", then try saying **"Where is the search box? Point it out to me."** StarDive will mark the location on the shared screen. While it answers, you can interrupt with a follow-up such as "What about the filter button?"

**Click Stop or press Esc twice to trigger an emergency stop at any time.**

## Try it on Mac

Recommended: Apple silicon, macOS 14 or later, Xcode or the Command Line Tools, and Python 3.12 or 3.13. The commands below build from the current `main` branch and produce `app/build/StarDive.app`. Old release packages and website recordings use an earlier interface.

```sh
git clone https://github.com/starixs/StarDive.git
cd StarDive
make app-adhoc
make open
```
