---
repo: "LarryE135/dsh-flash-presets"
name: "dsh-flash-presets"
description: "Reduce Token consumption of DeepSeek V4.1 Flash (lean presets + plan mode + built-in Windows fl-bash) / Raising token efficiency for DeepSeek V4.1 Flash without losing performance"
originalDescription: "降低 DeepSeek V4.1 Flash 的 Token 消耗（精简预设 + 计划模式 + 内置 Windows fl-bash）/ Raising token efficiency for DeepSeek V4.1 Flash without losing performance"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LarryE135/dsh-flash-presets"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["dsh-plugin", "token-efficiency", "dsh", "deepseek-harness", "deepseek-harness-plugin"]
stars: 451
forks: 21
openIssues: 1
closedIssues: 59
watchers: 0
contributors: 7
recentReleases: 9
createdAt: "2026-09-22T16:27:57Z"
lastCommitAt: "2026-12-28T07:54:27Z"
lastReleaseAt: "2026-11-06T13:47:47Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 28
maintainers: ["LarryE135", "exxperto", "Altairpaca"]
openGraphImageUrl: "https://opengraph.githubassets.com/9915a350f86d033697ab6bec66d018fab743259a42f763291acb13793c2d8cf0/LarryE135/dsh-flash-presets"
---

---

| DSH-Bench total tokens | DSH-Bench estimated cost | DSH-Bench total time | Windows sandbox shell latency |
| :---: | :---: | :---: | :---: |
| **−42.5%** | **−31.1%** | **−39.8% (0.60×)** | **141 ms → 11–13 ms (10.8×)** |
| `lean-v3.5` vs standard (294 runs) | ¥30.66 → ¥21.11 (per answer ¥0.0718) | 8.4 h → 5.1 h · no significant difference in accuracy detected | `fl-bash 1.0.10` historical measurement (`1.2.3` on this machine 169 → 13 ms) |

```console
# Run in the directory containing the downloaded Release asset; keep this file after installation
dsh plugin --profile web add ./dsh-flash-presets-0.4.5.tgz
```

> Does not change the model's capability ceiling; focuses on completing engineering tasks within the model's capabilities using fewer tokens, lower cost, and less waiting time.

---

## Included contents

A single plugin card on the DSH plugin page provides 4 ready-to-install modules. The preset list stays clean (only the two current presets are shown; old sessions are handled automatically by in-memory aliases):
