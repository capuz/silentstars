---
repo: "bychance6600/dsh-perch"
name: "dsh-perch"
description: "A personality that can only grow, not be configured: DSH session + QQ, driven by an event stream. Zero dependencies, data stays local only."
originalDescription: "一个只能长大、不能被设定的人格：DSH 会话 + QQ，事件流驱动。零依赖，数据只在本地。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bychance6600/dsh-perch"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["ai-companion", "deepseek-harness", "dsh", "dsh-plugin", "emergent-behavior", "event-sourcing", "onebot", "qq-bot", "zero-dependencies", "bilibili"]
stars: 8
forks: 1
openIssues: 2
closedIssues: 15
watchers: 0
contributors: 5
recentReleases: 6
createdAt: "2026-11-06T18:00:28Z"
lastCommitAt: "2026-12-24T12:31:47Z"
lastReleaseAt: "2026-12-23T11:28:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 56
maintainers: ["bychance6600"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1448582944/481591fa-46e2-4e6d-a790-7be9a0fdcc77"
discussionCount: 0
---

# 🐦 dsh-perch

**Changed the model, do you still have to get to know her from scratch?**

```bash
npm install dsh-perch
```

Requires DSH `>=0.2.0-rc.1` and Node `>=22`. Restart the host after installing. By default it starts from a DSH session. QQ, world viewing, Bilibili/Douyin login, and voice are optional entry points, enabled according to the host and local assets. The npm package includes the `bin/` ffmpeg that was present on the packaging machine. If ffmpeg is missing, you can run `node tools/setup-ffmpeg.mjs <ffmpeg.zip>` in the repository, or use `install.ps1` to install the plugin into the DSH profile and also install ffmpeg (`-LocalPath` / `-FfmpegZip` are optional).

## She is not a prompt

She is not an assistant, and she is not roleplay. Many AI products hide 'who she is' inside a prompt. dsh-perch keeps her experiences in a local, append-only event stream. What she said, what she saw, and when she changed her mind all have traceable origins. The model can be swapped, the room can be swapped, and what has already happened is still here.
