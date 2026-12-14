---
repo: "uniqueopensource/permissionproof"
name: "permissionproof"
description: "Test every permission before you ship. Local-first, cross-layer permission contracts and evidence reports for developers."
readmeQualityOk: true
url: "https://github.com/uniqueopensource/permissionproof"
homepage: "https://uniqueoss.com/docs/permissionproof"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [84]
topics: ["access-control", "authorization", "developer-tools", "firebase", "github-actions", "rbac", "typescript", "vscode-extension"]
stars: 2
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-02T07:46:36Z"
lastCommitAt: "2026-12-11T05:28:12Z"
lastReleaseAt: "2026-12-03T07:50:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 46
maintainers: ["KPhanindraReddy"]
openGraphImageUrl: "https://opengraph.githubassets.com/58ffb0ffd14cb5fdaeb4de831b93a1915375f4f61a2bd3413e72e07eebee437b/uniqueopensource/permissionproof"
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
