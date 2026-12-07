---
repo: "getkirby/kql"
name: "kql"
description: "Kirby's Query Language API combines the flexibility of Kirby's data structures, the power of GraphQL and the simplicity of REST."
readmeQualityOk: true
url: "https://github.com/getkirby/kql"
homepage: "https://getkirby.com"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["kirby", "cms", "api", "query", "flat-file", "file-based", "headless-cms", "query-language", "json", "kql"]
stars: 150
forks: 6
openIssues: 6
closedIssues: 41
watchers: 9
contributors: 7
recentReleases: 1
createdAt: "2020-01-15T14:33:39Z"
lastCommitAt: "2026-12-07T10:31:30Z"
lastReleaseAt: "2026-12-07T10:29:46Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 97
undervaluedScore: 46
maintainers: ["bastianallgeier", "johannschopplich"]
openGraphImageUrl: "https://opengraph.githubassets.com/33c4f61bc1917bdcc53916c08b788e90d16aac55745748922da728802b820bb5/getkirby/kql"
fundingLinks: ["CUSTOM:https://getkirby.com/buy"]
---

# Kirby QL

Kirby's Query Language API combines the flexibility of Kirby's data structures, the power of GraphQL and the simplicity of REST.

The Kirby QL API takes POST requests with standard JSON objects and returns highly customized results that fit your application.

## Playground

You can play in our [KQL sandbox](https://kql.getkirby.com). The sandbox is based on the Kirby starterkit.

> ℹ️ Source code of the playground is [available on GitHub](https://github.com/getkirby/kql.getkirby.com).

## Example

Given a POST request to: `/api/query`

```json
{
  "query": "page('photography').children",
  "select": {
    "url": true,
    "title": true,
    "text": "page.text.markdown",
    "images": {
      "query": "page.images",
      "select": {
        "url": true
      }
    }
  },
  "pagination": {
    "limit": 10
  }
}
```
