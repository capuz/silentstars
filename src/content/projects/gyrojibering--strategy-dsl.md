---
repo: "GyroJibering/strategy-dsl"
name: "strategy-dsl"
description: "A Python factor DSL for quantitative researchers: typed IR, C++ generation, three-way consistency verification, checkpoint reproduction, and traceable parameter experiments."
originalDescription: "面向量化研究员的 Python 因子 DSL：类型化 IR、C++ 生成、三方一致性验证、检查点复现与可追溯参数实验。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GyroJibering/strategy-dsl"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 34
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-29T08:00:01Z"
lastCommitAt: "2026-12-03T02:54:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 15
maintainers: ["GyroJibering"]
openGraphImageUrl: "https://opengraph.githubassets.com/e265ebbdd362f230441720df7ce60b72cb2adc3cc8750b8fb4572b18cc9ca79e/GyroJibering/strategy-dsl"
---

Researchers write streaming factors in Python, and production then requires rewriting them in C++. This step is the most error-prone: for example, whether the window includes the current trade, how missing values are handled, and whether session switches should reset state. When the results of the two sides don't match, the only option is manual line-by-line debugging.

Strategy DSL lets you write a factor as an expression graph. A single definition yields:

- a Python reference interpreter, used directly for research;
- readable C++17 source code and a dynamic library, delivered to the production host through a C ABI;
- a per-event, per-node consistency report. When results don't match, the report points to the first mismatched event, node, and source line, and exports a reproduction bundle that can be replayed on its own.

The runtime depends only on Python 3.9+ and a C++17 compiler (clang++ or g++). It has no third-party libraries.
