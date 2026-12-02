---
repo: "HK-SHAO/HK-SHAO.github.io"
name: "HK-SHAO.github.io"
description: "shao fun's website."
originalDescription: "shao fun's website."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/HK-SHAO/HK-SHAO.github.io"
homepage: "https://shao.fun"
language: "MDX"
languages: ["MDX", "Astro"]
languagePcts: [39, 37]
stars: 18
forks: 11
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2019-01-24T06:51:50Z"
lastCommitAt: "2026-12-02T09:25:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 93
undervaluedScore: 58
maintainers: ["HK-SHAO"]
openGraphImageUrl: "https://opengraph.githubassets.com/34843880a49cff5da17132cc9c4dbcef544f091f69ac52bd5554d98a62cf6dde/HK-SHAO/HK-SHAO.github.io"
discussionCount: 12
---

# sf-blog

Personal blog and portfolio site of 烧风.

## Development

```bash
vp install
vp run dev
```

## Check and Build

```bash
vp test
vp run check
vp run build
vp run preview
```

Astro builds the site into `dist/`. GitHub Actions checks, builds, and publishes to GitHub Pages on `main`. For Cloudflare Pages, set the build command to `pnpm run build` and the output directory to `dist`.

## Music Box Entry

The Music Box landing page is `/musicbox/`, and the production notes are at `/musicbox/notes/`. After a visitor clicks to try it, the page loads the 3D scene from `https://musicbox.shao.fun/`. The Bilibili entry is always kept. While the standalone site is under maintenance, you can set `PUBLIC_MUSICBOX_WEB_READY` to `false` in the GitHub Actions repository variables or the Cloudflare Pages build environment to temporarily show only the Bilibili entry.

## Content

Copy `src/content/entries/_template.mdx` to start writing. Articles, works, and standalone content pages share one MDX content collection: regular entries are articles, entries tagged `Work` go to the work routes, and entries tagged `Page` are loaded by standalone pages.
