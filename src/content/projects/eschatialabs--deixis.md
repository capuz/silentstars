---
repo: "EschatiaLabs/Deixis"
name: "Deixis"
description: "Deixis: small multilingual vision-language model tunes that point, box, drag and refuse on screens. Code, generators and the DeixisBench scorer."
readmeQualityOk: true
url: "https://github.com/EschatiaLabs/Deixis"
homepage: "https://deixisai.com"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["benchmark", "computer-use", "gui-grounding", "multilingual", "vision-language-model", "accessibility", "gui-agent", "huggingface", "on-device", "screen-grounding"]
stars: 39
forks: 21
openIssues: 7
closedIssues: 22
watchers: 1
contributors: 19
recentReleases: 1
createdAt: "2026-12-07T18:10:22Z"
lastCommitAt: "2026-12-26T10:27:28Z"
lastReleaseAt: "2026-12-14T08:02:11Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "funded", "fork_magnet"]
healthScore: 93
undervaluedScore: 47
maintainers: ["mertkayacs", "dependabot[bot]", "Changsheng0727"]
openGraphImageUrl: "https://opengraph.githubassets.com/9be9f1fe8e996c00e751961eb325d74a4f69939aafa526040362e42ccef2b1fb/EschatiaLabs/Deixis"
fundingLinks: ["CUSTOM:https://eschatialabs.com/#sponsors"]
discussionCount: 4
---

Deixis is one of the strongest small open vision models for screen pointing: Deixis-4B boxes and drags better
than any open model we tested, including models up to 32B, and refuses absent targets with far fewer false
refusals than the one model that refuses more often. On a shared DeixisBench subset, Deixis-4B reaches 46.2% box
IoU50 and 37.0% drag accuracy, the highest of nine models, and refuses 70.6% of absent targets with 4.3% false
refusals; Qwen3-VL-4B refuses 73.9% with 34.2% false refusals ([comparison](#results)). Four larger models click more
accurately on that subset: Holo2-8B, UI-Venus-1.5-8B, UI-Venus-1.5-30B-A3B and GUI-Owl-1.5-32B.

Deixis is a complete open-source solution: weights, code and training recipe under Apache-2.0 and the benchmark under CC BY 4.0, small enough to run on one consumer GPU; the 0.8B model is built to run in the browser. Give it a screenshot and an instruction in English, Turkish, German,
Japanese, Korean or Chinese, and it answers with one JSON object on a 0 to 1,000 grid:
