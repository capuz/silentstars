---
repo: "TheFehr/n8n-nodes-pocketbase"
name: "n8n-nodes-pocketbase"
description: "n8n community node for PocketBase: HTTP requests with credentials and a realtime trigger"
readmeQualityOk: true
url: "https://github.com/TheFehr/n8n-nodes-pocketbase"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["n8n", "n8n-community-node-package", "pocketbase", "realtime"]
stars: 32
forks: 13
openIssues: 1
closedIssues: 13
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-06-05T07:12:29Z"
lastCommitAt: "2026-12-07T10:36:13Z"
lastReleaseAt: "2026-04-25T07:05:00Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 62
maintainers: ["renovate[bot]", "thefehr-automation-bot[bot]", "TheFehr"]
openGraphImageUrl: "https://opengraph.githubassets.com/936ecd54c6bbb950fc1e713a6e5f01410380c31e72cc9d00c856b1dd3971231e/TheFehr/n8n-nodes-pocketbase"
---

# n8n-nodes-pocketbase

This is a n8n community node. It lets you use PocketBase in your n8n workflows.

PocketBase is an open source backend consisting of embedded database (SQLite) with realtime subscriptions, built-in auth management, convenient dashboard UI and simple REST-ish API.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation)  
[Usage Tips](#usage-tips)  
[Operations](#operations)  
[Credentials](#credentials)
[Compatibility](#compatibility)  
[Development](#development)  
[Resources](#resources)

## Usage Tips

### Clearing Fields
To clear a field (set it to its zero-value or delete a file), you can send `null` as the value:
- **Text/Number/Select/Relation**: Use an expression to return `null` to clear the field.
- **JSON**: Use `null` to store a literal null value.
- **File**: Use `null` to delete the existing file.

In the **Fields** parameter, use an expression: `={{ null }}`.  
In the **JSON Body**, use the literal `null`: `{"myField": null}`.
