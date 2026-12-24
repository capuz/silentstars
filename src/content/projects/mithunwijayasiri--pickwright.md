---
repo: "MithunWijayasiri/Pickwright"
name: "Pickwright"
description: "Extension that turns any page element into a Playwright locator."
readmeQualityOk: true
url: "https://github.com/MithunWijayasiri/Pickwright"
homepage: "https://mithunwijayasiri.github.io/Pickwright/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [69]
topics: ["extension-chrome", "playwright", "typescript"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 12
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-29T19:04:33Z"
lastCommitAt: "2026-12-24T10:46:13Z"
lastReleaseAt: "2026-08-08T08:23:55Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 51
maintainers: ["MithunWijayasiri", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b317070e48a32244fd2149973e083fea8abe0fa42da6d009f24e337f87f3e8d/MithunWijayasiri/Pickwright"
fundingLinks: ["KO_FI:https://ko-fi.com/mithunwijayasiri"]
discussionCount: 1
---

# Pickwright

Click an element on any page and get a Playwright locator, copied and ready to paste into your test. Works in Chrome, Edge and Firefox.

## Features

- Picks elements without triggering clicks or other page actions.
- Prefers `getByTestId`, `getByRole` and `getByText`, and falls back to CSS only when nothing better matches exactly one element.
- Skips auto-generated IDs and framework class names such as Angular's `mat-` and `cdk-`.
- Works inside open shadow roots and same-origin iframes, adding the `frameLocator()` chain for you.
- Multi-pick collects several elements in one session and copies them as one list.
- Keeps your last 20 history entries, stored only in your browser.

## Install

- [Chrome Web Store](https://chromewebstore.google.com/detail/pickwright-playwright-loc/kgikopoehffaodbicnhajokkmhgjofjo) for Chrome and Edge
- [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/pickwright/) for Firefox 140 or later

Download the package for your browser from the [latest release](https://github.com/MithunWijayasiri/Pickwright/releases/latest).

**Chrome or Edge**
