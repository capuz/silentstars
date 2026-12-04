---
repo: "ekinnee/omniroute-openclaw"
name: "omniroute-openclaw"
description: "OmniRoute provider plugin for OpenClaw"
readmeQualityOk: true
url: "https://github.com/ekinnee/omniroute-openclaw"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 6
forks: 1
openIssues: 6
closedIssues: 30
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-07-17T18:34:58Z"
lastCommitAt: "2026-12-04T20:31:00Z"
lastReleaseAt: "2026-08-20T17:02:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 53
maintainers: ["ekinnee", "dependabot[bot]", "zackmsa777-a11y"]
openGraphImageUrl: "https://opengraph.githubassets.com/407f939ec703b4eae507458b679f4bdd06cfbd227ad907448e5034dad0ec905c/ekinnee/omniroute-openclaw"
---

# OmniRoute Provider Plugin for OpenClaw

Registers [OmniRoute](https://github.com/diegosouzapw/OmniRoute) — a multi-provider model routing proxy — as a first-class text inference, embedding, image generation, video generation, music generation, speech, batch audio transcription, web fetch, and web search provider in [OpenClaw](https://github.com/openclaw/openclaw). Install the plugin from [ClawHub](https://clawhub.ai/ekinnee/plugins/omniroute-provider). Routes through models from 236+ providers with automatic fallback, live model discovery, and OpenAI-compatible transport.

Current release: `3.1.0`. See the [changelog](https://github.com/ekinnee/omniroute-openclaw/blob/HEAD/CHANGELOG.md) for version history
and the [GitHub Release](https://github.com/ekinnee/omniroute-openclaw/releases/tag/v3.1.0)
for the compatibility contract and verification record.

This plugin requires OpenClaw `2026.10.10` or newer. Provider readiness and the
standalone catalog audit use OpenClaw's async auth checks and runtime-config
preparation. On an older OpenClaw, install `3.1.0`, the last release for the
`2026.7.1` floor:
`openclaw plugins install clawhub:@ekinnee/omniroute-provider@3.1.0`.
