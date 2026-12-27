---
repo: "deveshpunjabi/poise-ui"
name: "poise-ui"
description: "A skill for coding agents that transforms vague UI requests into polished, production-quality frontends."
readmeQualityOk: true
url: "https://github.com/deveshpunjabi/poise-ui"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["agent-skill", "agent-skills", "ai-agent-skill", "frontend-development", "ui-ux-design", "frontend-skill", "modern-frontend-skill"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-04T16:55:58Z"
lastCommitAt: "2026-12-27T15:40:33Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 25
maintainers: ["deveshpunjabi"]
openGraphImageUrl: "https://opengraph.githubassets.com/04e7981f446dae5d17247dae65fe64ef41523d6c06ecf69f6ed56c581cda5325/deveshpunjabi/poise-ui"
---

Calibrated 2D UI systems, OKLCH + Tailwind v4 tokens, and a Playwright WCAG + layout gate for coding agents.

---

## Why

Ask an agent for a landing page or dashboard with no guardrails and you get the same defaults every time: dark violet gradients, three identical icon cards, hardcoded hex values, broken mobile overflow, and wiped `shadcn/ui` tokens.

| Without `poise-ui` | With `poise-ui` |
|---|---|
| Generic purple glows, 3-card icon walls, `#hex` leaks, lorem ipsum | 5 focused aesthetics (1 loaded per task), `:root` OKLCH tokens, real copy |
| Mobile overflow, clipped fixed navbars, low-contrast frosted glass | Headless Chromium check at `1440x900` & `390x844` + composited WCAG contrast |
| Next.js 15 drift (`next lint`, `middleware.ts`) & broken brownfield themes | Next.js 16 + Tailwind v4 `@theme inline` + `shadcn/ui` variable preservation |

---

## Install

Works with **Claude Code**, **Cursor**, **Codex**, **Gemini CLI**, **Antigravity**, and any AAIF-compatible coding agent.

```bash
npx skills add deveshpunjabi/poise-ui --skill poise-ui -g -y
```
