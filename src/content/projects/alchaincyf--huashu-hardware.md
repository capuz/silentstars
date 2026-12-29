---
repo: "alchaincyf/huashu-hardware"
name: "huashu-hardware"
description: "Turn a one-sentence idea into orderable hardware: design the look, draw the circuit board in 嘉立创EDA, add a 3D-printed enclosure, play it in a web page first, and produce a one-page ordering guide. You can also turn famous paintings into circuit boards. Agent skill: from a one-sentence idea to an orderable PCB, enclosure and playable simulation."
originalDescription: "把一句话想法做成能下单的硬件：定外观、用嘉立创EDA画电路板、配3D打印外壳、在网页里先玩一遍、出一页下单说明；也能把名画做成电路板。Agent skill: from a one-sentence idea to an orderable PCB, enclosure and playable simulation."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/alchaincyf/huashu-hardware"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [72, 26]
topics: ["3d-printing", "agent-skills", "circuitpython", "claude-code", "claude-code-skills", "claude-skills", "codex", "easyeda", "hardware", "huashu-skills"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-28T23:45:05Z"
lastCommitAt: "2026-12-29T11:28:00Z"
lastReleaseAt: "2026-12-28T23:45:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 16
maintainers: ["alchaincyf"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e53858998e31c40c52230642664527c5099f1061b81ad1d9da8b1051631791e/alchaincyf/huashu-hardware"
---

> *“Tell it a small thing you want, and get back a set of files ready to order.”*

**From a one-sentence idea to a finished design: define the look, draw the circuit board, add an enclosure, play it in the browser first, then get a one-page ordering guide.**

No circuit design or coding skills are needed. Agents that can run commands, such as Claude Code and Codex, can use it.

---

## Start with three real projects

A ring of lights sits on a desktop pomodoro timer. Once the board is drawn and the enclosure is made, can the USB cable really plug all the way in? We tried two cutout sizes with the same 12.35 mm wide plug model. A 13.4 mm opening lets it in. Narrowed to 11 mm, the enclosure blocks the plug. Restored to 13.4 mm, it passes again.

After cloning this repository, run the following from the repository root. You need Bash, Python 3.12+ and Node.js 22.12+. Once dependencies are installed, the first set of simulations can be rerun offline.

```sh
bash scripts/setup.sh
node examples/test.mjs
```
