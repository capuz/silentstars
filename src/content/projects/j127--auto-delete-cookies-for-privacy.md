---
repo: "j127/auto_delete_cookies_for_privacy"
name: "auto_delete_cookies_for_privacy"
description: "A browser extension that auto-deletes cookies to protect your privacy -- based on Cookie-AutoDelete but works with Manifest v3"
readmeQualityOk: true
url: "https://github.com/j127/auto_delete_cookies_for_privacy"
homepage: "https://chromewebstore.google.com/detail/auto-delete-cookies-for-p/ghnodpmkiilfdelcloblidoeecblgbfp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["brave-extension", "chrome", "chrome-extension", "cookies", "firefox", "firefox-addon", "firefox-extension", "privacy", "privacy-protection", "privacy-tools"]
stars: 11
forks: 0
openIssues: 8
closedIssues: 224
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-07-05T04:28:52Z"
lastCommitAt: "2026-12-04T19:51:28Z"
lastReleaseAt: "2026-11-07T16:17:16Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 59
maintainers: ["j127", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/65519412bdb921579c01b705df12c87c0d0f51aafca9bb82a4c3ad97bf61c15e/j127/auto_delete_cookies_for_privacy"
discussionCount: 14
---

# Auto-Delete Cookies for Privacy

This is a browser extension for Chrome, Brave, and Firefox that automatically deletes cookies and other site data when you close tabs, except for sites that you mark as safe.

**Auto-Delete Cookies for Privacy** is based on Cookie-AutoDelete, but it works with Manifest v3, and it has some new features too. It also fixes some silent bugs that are found in the older Cookie-AutoDelete extension and some of the other forks.

## What it does

- Deletes cookies (and other site data) from a site shortly after its last tab closes
- Two kinds of keep rules: **Keep** (never cleaned) and **Keep until browser closes**
- Clears other leftovers too, unless you turn that off: LocalStorage, IndexedDB, cache, service workers, plugin data
- One-click manual cleanup for the current site from the popup or right-click menu
- Turn automatic cleaning off from the popup for an hour, until the browser restarts, or until you turn it back on; you can also give it a keyboard shortcut on your browser's extension shortcuts page (`chrome://extensions/shortcuts`, or Firefox's Add-ons page → gear → Manage Extension Shortcuts).
