---
repo: "yeasy/mdPress"
name: "mdPress"
description: "Modern publishing system for books and documentations in markdown"
readmeQualityOk: true
url: "https://github.com/yeasy/mdPress"
language: "Go"
languages: ["Go"]
languagePcts: [89]
topics: ["modernized", "book", "documentation-tool", "markdown", "tool"]
stars: 33
forks: 5
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-03-19T02:42:27Z"
lastCommitAt: "2026-12-01T21:50:31Z"
lastReleaseAt: "2026-03-23T16:07:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 48
maintainers: ["yeasy", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae15ceba01915b45d3fdcb7dae6c19fa92251b70cfc785b5d2f1d2308ca70a1e/yeasy/mdPress"
---

# mdPress

[中文说明](https://github.com/yeasy/mdPress/blob/HEAD/README_zh.md)

**Publish Markdown as a polished docs site, printable PDF, portable HTML, and ePub**.

```
$ mdpress build --format site,pdf,html,epub

  [1/5] Initializing theme system ... ✓ technical
  [2/5] Parsing chapters (4 top-level) ... ✓ 4 chapters
  [3/5] Generating cover and TOC ... ✓
  [4/5] Assembling HTML ... ✓
  [5/5] Generating output (site, pdf, html, epub) ... ✓

  ✅ Build completed (elapsed 845ms)
  ✓ Generated pdf   → /home/you/my-book/my-book.pdf
  ✓ Generated html  → /home/you/my-book/my-book.html
  ✓ Generated site  → /home/you/my-book/_book/index.html
  ✓ Generated epub  → /home/you/my-book/my-book.epub
```

Use `book.yaml` for full control, `SUMMARY.md` for GitBook-style projects, or zero-config discovery for a focused docs folder. For large repositories, point mdPress at the specific docs/book directory instead of the repo root.
