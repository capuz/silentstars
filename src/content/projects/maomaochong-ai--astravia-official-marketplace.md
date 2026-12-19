---
repo: "maomaochong-ai/astravia-official-marketplace"
name: "astravia-official-marketplace"
description: "open-astravia marketplace plugin repository, where the plugins I usually develop are kept."
originalDescription: "open-astravia市场插件仓库，平时开发的插件都在这里。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/maomaochong-ai/astravia-official-marketplace"
homepage: "https://www.astravia.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
stars: 10
forks: 8
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-01T12:12:48Z"
lastCommitAt: "2026-12-19T09:23:52Z"
lastReleaseAt: "2026-10-08T15:25:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 66
maintainers: ["maomaochong-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/89aea14101140d8fed2a80c8f318be1e2612977a5f60613ddd51cf8c85879992/maomaochong-ai/astravia-official-marketplace"
---

# Astravia Official Marketplace

Official ability marketplace for the Astravia desktop application's GitHub ability source.

The catalog includes document skills, Notion, Cloudflare, Xiaohongshu, X API and
[Zhihu Research](https://github.com/maomaochong-ai/astravia-official-marketplace/blob/HEAD/abilities/bundles/zhihu-research/README.md). Zhihu Research combines a research
guide with a separately installable search connection, using `klarkxy/zhihu-search` without
modifying its Python implementation. Its MCP requires uv on PATH and a Zhihu Access Secret;
Astravia collects the secret during installation. This is not a zero-runtime-dependency integration.

The Feishu ability is a CLI Provider plugin. Enabling it asks Desktop to probe and, when needed,
install the official `@larksuite/cli`; its detail-page slot shows the real lifecycle and turns the
official CLI's opaque setup URL into a QR code. Agent work still goes through the existing shell and
the CLI's bundled skills—there is no Astravia Action, MCP server or replacement Agent tool in between.
