---
repo: "yan-labs/yan-skills"
name: "yan-skills"
description: "Yan's agent skills collection — Google Trends SEO workflows, AI news, autopilot, and more. For Claude Code / Codex / Cursor."
originalDescription: "Yan's agent skills collection — Google Trends SEO workflows, AI news, autopilot, and more. For Claude Code / Codex / Cursor."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yan-labs/yan-skills"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [80]
topics: ["agent-skills", "claude-code", "google-trends", "seo", "skills"]
stars: 327
forks: 125
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-07-05T07:14:39Z"
lastCommitAt: "2026-12-27T15:24:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 29
maintainers: ["yan-labs"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbd2da26302daad7211256a73fb80c463931a4824d0ce0950710409bd0b36e4b/yan-labs/yan-skills"
---

Before installing, set these on your machine: `SKILLS_SOURCE` (the repository's GitHub owner/repository), `SKILLS_REPO_URL` (the clone URL), `RANKUP_PACKAGE` (the published npm package name), and `OPENCLI_PACKAGE_URL` (the OpenCLI package URL). The placeholders `example-owner` and `proxy.example.com` in the examples should be replaced to match your setup.

# yan-skills

Agent Skills for SEO and indie developers. **Building sites, picking keywords, acquiring backlinks, checking data, and reviewing and iterating.** The entire pipeline lives in this repo, and it runs as soon as you install it.

Compatible with multiple agent platforms and tested to work. Compatible with Claude Code, Codex CLI, Cursor, and any platform that reads `SKILL.md`. Licensed under MIT, so use it however you like.

```bash
npx skills add $SKILLS_SOURCE -g --all
```

---

## What problems this solves

Here's roughly how a day goes for someone building an independent site:
