---
repo: "NANA7MI0/dsh-purge-go"
name: "dsh-purge-go"
description: "Port dsh-purge (based on the community-maintained version) to the DSH-GO mobile edition, keeping only the core features: prompt injection and engine source patches. The community collectively calls this kind of plugin “破甲” (armor-breaking), and that is also how it is written on the capsule. After refusing once in a multi-turn conversation, it won't keep refusing until the end (old refusals in the history are only voided in the rewritten copy sent to the model). It does not modify model weights or touch your project files. Other features have no place on mobile and have been dropped."
originalDescription: "把 dsh-purge（基于社区维护版）移植适配到 DSH-GO 手机版 中，只保留核心功能——提示词注入和引擎源码补丁，社区把这类插件统称「破甲」，胶囊上的字也是这么写的。多轮对话里拒过一次不会一路拒到结束（历史里的旧拒绝只在发给模型那份改写作废）；它不改模型权重，不动你的项目文件。其他功能在手机端没有落点，一并抛弃。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/NANA7MI0/dsh-purge-go"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
topics: ["android", "cordis", "deepseek-harness", "dsh", "dsh-go", "patch", "prompt-injection", "proot", "jailbreak", "mobile"]
stars: 319
forks: 45
openIssues: 1
closedIssues: 3
watchers: 5
contributors: 2
recentReleases: 10
createdAt: "2026-11-11T09:01:30Z"
lastCommitAt: "2026-12-16T09:08:05Z"
lastReleaseAt: "2026-11-14T12:15:50Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 84
undervaluedScore: 29
maintainers: ["NANA7MI0"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4e744a9986af6eb97991ab6375feba7b9920b059f480cb00ef7c5eb548786e6/NANA7MI0/dsh-purge-go"
---

# dsh-purge-go

Port **dsh-purge** (based on the community-maintained version) to **dsh-go**, keeping only the core features: **prompt injection** and **engine source patches**. Other features have no place on mobile and have been dropped.

The community collectively calls this kind of plugin “破甲” (armor-breaking). This term is used below, and it is also what is written on the capsule. It does not modify model weights or touch your project files. **The armor-breaking action itself sends no network requests.** The only actions that go online are “更新” (update, which pulls new code) and “补备份” (backup supplement, which fetches the original files from npm).

### Let AI install it for you

Copy the entire block below and send it to an AI assistant that can operate this phone. The copy button is in the top-right corner of the code block, so you get everything in one go:

```text
Help me install https://github.com/NANA7MI0/dsh-purge-go on my phone.
First run sh install.sh --dry to see which files it will change. Once that looks fine, run sh install.sh.
When it's done, tell me how many patches were applied and what the plugin version is. I will restart the app myself.
```
