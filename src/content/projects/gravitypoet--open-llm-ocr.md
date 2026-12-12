---
repo: "GravityPoet/Open-LLM-OCR"
name: "Open-LLM-OCR"
description: "Bob Ultimate OCR: supports local privacy-focused models and cloud OCR via LLM APIs for high accuracy, switchable with one click. Fast, free, and privacy-friendly. Stronger recognition, with more model options."
originalDescription: "Bob 终极 OCR：支持本地隐私模型 + 大模型API云端 OCR 高精度，一键切换。快、免费、隐私好。识别能力更强，可选更多模型"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GravityPoet/Open-LLM-OCR"
homepage: "https://github.com/GravityPoet/JK-LLM-OCR"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [77]
topics: ["bobplugin", "bob-plugin", "macos", "ocr", "offline", "paddleocr", "privacy-first", "productivity", "cloud-ocr", "openai-compatible"]
stars: 6
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-11T12:48:58Z"
lastCommitAt: "2026-12-12T12:10:51Z"
lastReleaseAt: "2026-02-17T18:16:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 52
maintainers: ["GravityPoet"]
openGraphImageUrl: "https://opengraph.githubassets.com/f378b5cbae276620017c18686fc8180252f4410c8448b0a41b2defae08b72ac6/GravityPoet/Open-LLM-OCR"
---

# Open-LLM-OCR

## 0.6.8 Screenshot Line-by-Line and Haiku Speed (Bob 1.20+)

- "Translate → Service → Text Recognition" and "OCR → Service" are two separate configurations. Select "Vision LLM API" and adjust it in group ③. The default **original fidelity** requires line-by-line output that preserves indentation, blank lines, and duplicate items; **smart reading** only requires merging soft line breaks within article paragraphs; **structured layout** splits regions by blank lines, one paragraph per line, and returns [regionInfos](https://bobtranslate.com/plugin/object/ocrresult.html) to Bob without fabricating coordinates. Consecutive blank lines in structured mode represent only one region split. If the model has already merged lines, do not guess splits based on spaces.
- The OpenRouter standard `/api/v1` Chat interface + `anthropic/claude-haiku-5.5` + built-in instructions: **balanced** uses `reasoning.effort: low`; **fastest** disables thinking and sorts by low latency; **high precision** passes no thinking or routing parameters. Only one request is sent; image clarity is not reduced, and timeout or workspace privacy policies are not changed.
