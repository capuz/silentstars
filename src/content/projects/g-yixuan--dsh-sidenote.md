---
repo: "g-yixuan/dsh-sidenote"
name: "dsh-sidenote"
description: "Open a side conversation and leave a comment by selecting text. DSH (DeepSeek Harness) plugin: fork the main session into a side session. Side questions don't interrupt the main thread, and conclusions flow back with one click. Side chat & selection annotations for DSH."
originalDescription: "侧边开一岔对话，划选留一条注释——DSH（DeepSeek Harness）插件：fork 主会话成侧边会话，支线问题不打断主线，结论一键回流。Side chat & selection annotations for DSH."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/g-yixuan/dsh-sidenote"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["ai-coding", "annotations", "deepseek-harness", "deepseek-harness-plugin", "dsh-better-sidebar", "dsh-plugin", "side-chat", "sidechat", "typescript"]
stars: 62
forks: 13
openIssues: 7
closedIssues: 20
watchers: 0
contributors: 6
recentReleases: 4
createdAt: "2026-08-19T08:19:42Z"
lastCommitAt: "2026-12-09T17:14:19Z"
lastReleaseAt: "2026-09-21T13:41:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 40
maintainers: ["g-yixuan", "lilongsky", "DragonYang-code"]
openGraphImageUrl: "https://opengraph.githubassets.com/f003fb8451461eab3a01c22362a3590e3f3c77ae37d07034be2dc4b75e7aa74d/g-yixuan/dsh-sidenote"
---

Adds side chat and selection annotations to <b>DeepSeek Harness</b>.<br>
  When you hit a question, talk it through on the side. Once you have a conclusion, bring it back to the task you're advancing.

## Installation

In an environment where DSH is already installed, run:

```bash
dsh plugin --profile web add dsh-sidenote
```

Open DSH Web and click **"Side"** in the session top bar, or select a passage of a reply to start. You can also type `/side` to open side chat, and use `Alt+S` to switch input focus between main and side.

The main line maintains DSH **0.2.2 series (from rc.1)**, reusing the host's native chat interface. 0.2.2-rc.1 has been verified. Later RCs and final releases in the same series may be installed, and verification records are updated per exact version. DSH 0.2.2 requires Node.js 24.9 or later. This scope takes effect from plugin 0.8.3. 0.8.2 supports the 0.2.1 series. DSH 0.2.1 pins `dsh-sidenote@0.8.2`, 0.2.0-rc.2 pins `dsh-sidenote@0.7.6`, and earlier hosts pin their own last compatible packages. See the [compatibility policy](https://github.com/g-yixuan/dsh-sidenote/blob/HEAD/docs/compatibility.md) for details.
