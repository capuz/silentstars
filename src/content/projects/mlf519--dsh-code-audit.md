---
repo: "mlf519/dsh-code-audit"
name: "dsh-code-audit"
description: "DeepSeek Harness Security Code Audit Management Plugin"
originalDescription: "DeepSeek Harness安全代码审计管理插件"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/mlf519/dsh-code-audit"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["code-audit", "dsh-plugin", "security"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-03T11:40:16Z"
lastCommitAt: "2026-12-01T09:03:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 19
maintainers: ["mlf519"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a14adc301f5956bb009154fd6f1329dd6affa0905acb442305397838c4e4b69/mlf519/dsh-code-audit"
---

# dsh-code-audit

DeepSeek Harness (DSH) code audit plugin: manages code audits as tasks, can drive DSH's native Agent sessions to audit according to the selected vulnerability prompts or an audit Skill, accumulates vulnerabilities, progress, and run traces, and exports directly deliverable professional audit reports.

Current version: **0.6.1** | Compatible with DSH `>=0.1.1-rc.2 <0.3.0` (including 0.2.x)

## Features

### Audit Tasks

- Create, modify, delete, enable / pause audit tasks, specifying the code directory, task description, and audit scope.
- **Two audit modes**: `按漏洞提示词` audits only the checked vulnerability types; `按审计 Skill` strictly follows the rules of the selected Skill. Both modes support vulnerability management, run records, and report export.
- **Popup directory picker**: supports drive letter / root, parent directory, breadcrumbs, and path input, with level-by-level preview before confirmation to avoid errors from manually typed paths.
- **Model and client sync**: tasks can directly select a model provider and model already configured in DSH; if none is selected, the fallback order is "task settings → plugin default → DSH default model".
