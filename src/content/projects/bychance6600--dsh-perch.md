---
repo: "bychance6600/dsh-perch"
name: "dsh-perch"
description: "A personality that can only grow, not be configured: DSH session + QQ, event-stream driven. Zero dependencies, data stays local."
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
recentReleases: 1
createdAt: "2026-11-06T18:00:28Z"
lastCommitAt: "2026-12-22T11:48:18Z"
lastReleaseAt: "2026-12-19T15:06:24Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 20
maintainers: ["bychance6600"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1448582944/481591fa-46e2-4e6d-a790-7be9a0fdcc77"
discussionCount: 0
---

# 🐦 dsh-perch

**Switched models, do you still have to get to know her from the beginning?**

```bash
npm install dsh-perch
```

Requires DSH `>=0.2.0-rc.1` and Node `>=22`. Restart the host after installing. By default it starts from a DSH session. QQ, watching the world, and voice are optional entry points, enabled according to the host and local assets.

## She is not a prompt

She is not an assistant, and she is not roleplay. Many AI products hide “who she is” in a single prompt. dsh-perch keeps her experiences in an append-only event stream stored locally. What she said, what she saw, and when she changed her mind all have traceable origins. The model can be swapped, the room can be swapped, and what has already happened is still here.

There is no personality configuration menu. This is not a chat log with a new name. The fact layer is append-only, while memory and relationships are derived artifacts that can be rebuilt. There is no “You are a gentle…” to fill in, and no personality sliders, affection numbers, or persona input box. Her shape can only grow out of experience.
