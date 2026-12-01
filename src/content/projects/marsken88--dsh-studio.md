---
repo: "marsken88/dsh-studio"
name: "dsh-studio"
description: "A role-based multi-agent R&D lifecycle kanban board: product, architecture, development, and testing each claim cards, a design-review gate blocks development that hasn't been reviewed, test cases regress by suite, and efficiency is measured per expert. All HTTP routes pass through DSH's Host/Origin fence and require an authenticated browser session; the only exception is the anonymous self-service ticket submission entry, which can only submit."
originalDescription: "角色化的多智能体研发生命周期看板：产品/架构/研发/测试各自认领卡片，设计评审闸门拦住未评审的开发，用例按套件回归，效能按专家度量。所有 HTTP 路由都过 DSH 的 Host/Origin 栅栏并要求已认证的浏览器会话；只有匿名自助提单入口例外，且它只能提交。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/marsken88/dsh-studio"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
topics: ["dsh-plugin"]
stars: 37
forks: 8
openIssues: 0
closedIssues: 50
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-09T05:07:37Z"
lastCommitAt: "2026-12-01T09:09:07Z"
lastReleaseAt: "2026-11-19T15:22:35Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["marsken88"]
openGraphImageUrl: "https://opengraph.githubassets.com/e5551d07a32cd88362343b78bdac9a9208b58ebef2f41697317c92d93037d6a0/marsken88/dsh-studio"
---

# dsh-studio

A "requirements & task workspace" for a company: a resident DSH plugin that packages **a kanban board + role agents + an internal marketplace** into the same page as DSH Web.
Self-hosted GitLab manages the code, Feishu handles communication, and agents handle the concrete work of the four roles: product / architecture / development / testing.

Runtime environment: DSH `>=0.2.2-rc.1` (the host's **minimum** version; for the actually verified combinations and per-item dependencies, see [docs/compatibility.md](https://github.com/marsken88/dsh-studio/blob/HEAD/docs/compatibility.md)), Node 22 or above, Linux/macOS (native Windows does not support `link:` installation + systemd hosting).

Maintenance: Supply Chain Digitalization group. For problems, open an issue in this repository, or find “Product” on the board directly; for the release process, see [docs/publish.md](https://github.com/marsken88/dsh-studio/blob/HEAD/docs/publish.md).
