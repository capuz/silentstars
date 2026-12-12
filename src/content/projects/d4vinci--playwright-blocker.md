---
repo: "D4Vinci/playwright-blocker"
name: "playwright-blocker"
description: "A plugin library for any Playwright-based library that allows blocking ads, domains, and resource types through injectors."
readmeQualityOk: true
url: "https://github.com/D4Vinci/playwright-blocker"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-03T21:48:01Z"
lastCommitAt: "2026-12-12T18:44:53Z"
lastReleaseAt: "2026-12-12T18:45:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 31
maintainers: ["D4Vinci"]
openGraphImageUrl: "https://opengraph.githubassets.com/e41604d505d2b3f15703a3666d10297ae446d7940358a10a09a532e4c79361de/D4Vinci/playwright-blocker"
fundingLinks: ["GITHUB:https://github.com/D4Vinci", "CUSTOM:https://buymeacoffee.com/d4vinci", "KO_FI:https://ko-fi.com/d4vinci"]
---

# playwright-blocker

A plugin library for any Playwright-based library that allows blocking ads, domains, and resource types through injectors. Supports sync and async pages, with optional IP checks to reduce SSRF risk.

This library was ported from the blocking code inside [Scrapling](https://github.com/D4Vinci/Scrapling).

## Install

Requires Python 3.10 or newer.

```bash
python -m pip install playwright-blocker
```

## Sync

```python
from playwright.sync_api import sync_playwright
from playwright_blocker import inject

with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    try:
        context = browser.new_context(service_workers="block")
        page = context.new_page()
        inject(page)
        page.goto("https://example.com")
        print(page.title())
    finally:
        browser.close()
```
