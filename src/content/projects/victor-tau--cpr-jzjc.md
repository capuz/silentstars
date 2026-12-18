---
repo: "Victor-Tau/cpr-jzjc"
name: "cpr-jzjc"
description: "Auto-detection plugin for ChatGPT capability degradation on the Codex Proxy RS platform"
originalDescription: "用于Codex Proxy RS平台的chatgpt降智自动检测插件"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Victor-Tau/cpr-jzjc"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [42, 24]
stars: 18
forks: 11
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-18T17:51:58Z"
lastCommitAt: "2026-12-18T22:24:38Z"
lastReleaseAt: "2026-10-22T00:20:24Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 60
maintainers: ["Victor-Tau", "codex", "monkeylxb"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff2f526cb851ae8dd0864469baafec3bb3000a2710f828308f5b0edbb6e538f3/Victor-Tau/cpr-jzjc"
---

> **Important**
>
> **Notice:**
>
> **26/12/15:** Degraded accounts are currently all routed to **`gpt-5.6-luna`** model, codenamed `gpt-x-xx-degrade2-luna-1p-codexswic-ev3`. The fingerprint detection result for degraded accounts is always **`5.6luna`**, and the model signal is very strong.
>
> **26/12/14:** Degraded accounts are currently very prone to triggering **`overloaded`**. **Enabling the log trigger feature is strongly recommended!**

# CPR Account Degradation Detection

On the **Codex Proxy RS (CPR)** management page, batch-detect account model outputs, view fingerprint match results, and perform re-tests, scheduled checks, and account handling according to custom rules. The project uses the digital fingerprint method and reference library from [lm-detector](https://github.com/Ikaleio/lm-detector)
