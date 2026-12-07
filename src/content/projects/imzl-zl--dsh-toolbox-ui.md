---
repo: "Imzl-zl/dsh-toolbox-ui"
name: "dsh-toolbox-ui"
description: "Toolbox panel for DeepSeek Harness Web: MCP manager (tools & JSON Schema, market, import, workspace copy) and skills manager (scopes & shadowing, enable/disable, model auto-invocation, skillhub.cn market)."
originalDescription: "Toolbox panel for DeepSeek Harness Web: MCP manager (tools & JSON Schema, market, import, workspace copy) and skills manager (scopes & shadowing, enable/disable, model auto-invocation, skillhub.cn market)."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Imzl-zl/dsh-toolbox-ui"
homepage: "https://www.npmjs.com/package/dsh-toolbox-ui"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
topics: ["dsh-plugin", "mcp", "cordis", "deepseek-harness", "dsh", "agent-skills", "skill-manager", "skills"]
stars: 50
forks: 2
openIssues: 0
closedIssues: 13
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-08-16T13:17:40Z"
lastCommitAt: "2026-12-07T14:00:09Z"
lastReleaseAt: "2026-09-02T05:34:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 40
maintainers: ["Imzl-zl", "Zhanglu", "krustd"]
openGraphImageUrl: "https://opengraph.githubassets.com/b06c9fba54f64edc4d5caeded41d16cf7676d1fe360057e43458641a9f0b03be/Imzl-zl/dsh-toolbox-ui"
---

Click the floating button at the bottom right, or “Toolbox” in the sidebar, to open the panel. It floats above the session, so you can change settings and review skills without interrupting the ongoing conversation. Three capability areas switch within the same panel: **MCP**, **Skills**, and **Tools**.

> The panel follows DSH's interface language. When DSH is set to English, the panel's text, buttons, and status are all in English (the dictionary is `EN_DICT` in `lib/client.js`). When DSH is set to Chinese, or the host has no language service, the original Chinese is shown. **The language switch is in DSH, not in the panel**: Settings → General → Language. The panel deliberately has no switch of its own, because the host is the single source of truth for language, and two switches would inevitably fall out of sync. If you have not chosen a language manually, the host infers it from the **browser language**. If the browser is in English, the panel is in English; in that case, choose Chinese once in Settings, and that choice will be remembered.
