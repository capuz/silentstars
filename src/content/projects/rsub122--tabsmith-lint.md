---
repo: "rsub122/tabsmith-lint"
name: "tabsmith-lint"
description: "Pre-submission compliance linter for Manifest V3 Chrome extensions — catch Chrome Web Store rejection risks before you submit"
readmeQualityOk: true
url: "https://github.com/rsub122/tabsmith-lint"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-06-26T00:44:54Z"
lastCommitAt: "2026-12-10T15:54:43Z"
lastReleaseAt: "2026-11-30T16:05:36Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 56
undervaluedScore: 26
maintainers: ["rsub122"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c48f94abc868b33285ccbc90b00c166d00162a845d2259a3859b4ac3acf0696/rsub122/tabsmith-lint"
---

# tabsmith-lint

A pre-submission compliance linter for browser extensions. It analyzes an unpacked
Manifest V3 Chrome extension (an unpacked directory, or the `.zip`/`.crx` you upload)
and reports likely Chrome Web Store rejection risks **before** you submit — unused/excessive permissions, missing permissions, MV3
violations, and broken file references — with a clear verdict and actionable fixes.

**Catch the "Purple Potassium" permission rejection before you submit.** The most
common Chrome Web Store rejection is excessive/unused permissions — declaring `tabs`,
`bookmarks`, `cookies`, or `<all_urls>` your code never actually uses. tabsmith-lint
statically checks your manifest against your code and maps findings to the violations
Chrome reviewers flag:
