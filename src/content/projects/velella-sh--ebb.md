---
repo: "velella-sh/ebb"
name: "ebb"
description: "The open almanac of software end-of-life."
readmeQualityOk: true
url: "https://github.com/velella-sh/ebb"
homepage: "https://velella.sh/ebb/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["dependencies", "deprecation", "end-of-life", "eol", "lifecycle", "npm-package", "open-data", "purl", "sbom", "supply-chain"]
stars: 5
forks: 3
openIssues: 143
closedIssues: 2108
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-11-08T20:47:16Z"
lastCommitAt: "2026-12-29T10:54:21Z"
lastReleaseAt: "2026-12-13T21:28:13Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 77
maintainers: ["velella-bot", "arminazimi", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1450650180/ed7ae624-3152-4700-9391-1b71560b5035"
discussionCount: 3
---

The open almanac of software end-of-life.<br>
  Dates, replacements and sources for packages, runtimes and actions. Offline, for tools and AI agents.

  
  
  

## Quick start

No install needed:

```bash
npx @velella/ebb check pkg:npm/request@2.88.2 # exit 1
# Stdout: ✖ pkg:npm/request@2.88.2: deprecated
```

The result tells you what happened, when, what to use instead and where the evidence is:

```text
✖ pkg:npm/request@2.88.2: deprecated
  Rule: npm.package.request.deprecated
  Lifecycle evidence: https://velella.sh/ebb/rules/npm-package-request-deprecated/
  Confidence: tentative
  Event: deprecated (2020-02-11)
  Replacement: Native fetch or a maintained HTTP client
  Sources:
    - https://www.npmjs.com/package/request
```

Use it in code:

```bash
npm install @velella/ebb
```
