---
repo: "uniqueopensource/permissionproof"
name: "permissionproof"
description: "Test every permission before you ship. Local-first, cross-layer permission contracts and evidence reports for developers."
readmeQualityOk: true
url: "https://github.com/uniqueopensource/permissionproof"
homepage: "https://uniqueoss.com/docs/permissionproof"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [83]
topics: ["access-control", "authorization", "developer-tools", "firebase", "github-actions", "rbac", "typescript", "vscode-extension", "cli", "good-first-issue"]
stars: 1
forks: 7
openIssues: 15
closedIssues: 11
watchers: 0
contributors: 9
recentReleases: 3
createdAt: "2026-12-02T07:46:36Z"
lastCommitAt: "2027-01-01T02:30:54Z"
lastReleaseAt: "2026-12-03T07:50:38Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 80
undervaluedScore: 85
maintainers: ["KPhanindraReddy", "claude", "jamalstingray"]
openGraphImageUrl: "https://opengraph.githubassets.com/49eb8a7dcad46c2841a9f923a2666d581d478d53fef46fd324b811da832dda0c/uniqueopensource/permissionproof"
discussionCount: 0
promoted: true
postedAt: "2026-12-14T10:04:48.326Z"
---

# <img src="https://raw.githubusercontent.com/uniqueopensource/permissionproof/HEAD/assets/permissionproof.svg" alt="" width="32" align="center"> PermissionProof

**Test every permission before you ship.** A local-first authorization contract checker from Unique Open Sources. Declare what an actor may do once, and see the evidence for each application layer side by side.

A customer should be able to read an order they own. In the included shop, the regression fixture removes that permission from the API. The interface still shows the order and the database still returns it. PermissionProof points to the API row for `owner-read`.

## Install the developer preview

Use Node.js 24.12 or newer to install the CLI and run its included shop test.

```sh
npm install -g permissionproof@0.1.0-dev.1
permissionproof test --demo corrected
```
