---
repo: "letterstory/letter"
name: "letter"
description: "Open-source Agent Site framework and CLI (\"Next.js for agents\") — Markdown twins, /ask, /mcp, discovery files, and free hosting on Letter"
readmeQualityOk: true
url: "https://github.com/letterstory/letter"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [59, 41]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-12-10T20:50:07Z"
lastCommitAt: "2026-12-15T23:42:16Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 39
maintainers: ["devin-ai-integration[bot]", "cmillstein1", "mahirkhan0828"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfea4065a8a09e9fc95dc4f0a0f189c0ed0cc746d92ac9071715c2782f465738/letterstory/letter"
---

AI agents read your website before they recommend you. Letter gives them a version built for them: every page as clean Markdown, an `/ask` endpoint that answers with quotes from your own pages, an MCP server, and the discovery files agents look for.

It builds from your repo or from your public URL, and it runs anywhere. Host it free on Letter, or on your own servers.

## Quickstart

```bash
npx @letterstory/letter init https://acme.com
npx @letterstory/letter build
npx @letterstory/letter deploy
```

Inside your site's repo, run `init --url https://acme.com` instead. It reads your pages from the code (Markdown, MDX, Next.js, Astro, OpenAPI) and doesn't miss any that a crawl can't reach. If the repo has no public pages (a Shopify theme, a Worker, a login-only or browser-rendered app), `build` reads the live site instead.

Then link the Agent Site from your site, so agents find it. `install` prints what to add, for a repo or a site builder alike: a visually hidden first line in the layout, a footer link (with `/llms.txt` linked too) and a link plus ask line in `/llms.txt`, all in one prompt for your coding agent:
