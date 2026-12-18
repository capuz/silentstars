---
repo: "fabioglimb/even-kitchen"
name: "even-kitchen"
description: "Smart cooking assistant for Even Realities G2 glasses — recipes, step-by-step guidance, and timers on your lens."
readmeQualityOk: true
url: "https://github.com/fabioglimb/even-kitchen"
homepage: "https://even-kitchen.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 5
forks: 2
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-17T21:44:24Z"
lastCommitAt: "2026-12-18T14:06:28Z"
lastReleaseAt: "2026-04-10T00:40:42Z"
status: "thriving"
tags: []
healthScore: 43
undervaluedScore: 24
maintainers: ["fabioglimb"]
openGraphImageUrl: "https://opengraph.githubassets.com/897a8610ac0ab6bbe2ef60c50ea8d3fe1479ccc75fe675d321364d7821c57e58/fabioglimb/even-kitchen"
---

# EvenKitchen

A hands-free cooking companion for **Even Realities G2 glasses**. Browse recipes, follow step-by-step cooking instructions with independent per-step timers, import recipes from any URL using AI, and navigate everything hands-free on your glasses while cooking.

---

## Features

### Recipe Library
- Browse recipes by category with a filter bar
- Add, edit, delete, archive/unarchive recipes
- Export/import recipes as JSON for backup and sharing

### AI-Powered Recipe Import
- Paste any recipe URL and extract the full recipe using AI
- Supports **OpenAI** (GPT-4o, GPT-4o Mini), **Anthropic** (Claude Sonnet 4, Claude Haiku 4.5), and **DeepSeek** (Chat, Reasoner)
- Faithfully extracts every step, ingredient, and timing from the original source
- Automatically translates recipes into your chosen language
- API keys encrypted at rest using Web Crypto API (AES-256-GCM)

### Recipe Detail
- Full recipe overview: ingredients, steps, prep/cook time, servings, difficulty
- Start cooking with one tap
- Edit, archive, or delete recipes
