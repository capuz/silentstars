---
repo: "chrisweb/rehype-github-alerts"
name: "rehype-github-alerts"
description: "rehype plugin to create alerts (admonitions/callouts) ⚠️, mimicking the way alerts get rendered on github.com"
readmeQualityOk: true
url: "https://github.com/chrisweb/rehype-github-alerts"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [40, 34]
topics: ["admonitions", "alerts", "callouts", "github", "hast", "rehype", "rehype-plugin", "markdown", "mdx", "typescript"]
stars: 37
forks: 2
openIssues: 9
closedIssues: 10
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-11-01T19:27:46Z"
lastCommitAt: "2026-12-14T19:49:15Z"
lastReleaseAt: "2025-11-09T17:24:38Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 91
undervaluedScore: 25
maintainers: ["chrisweb"]
openGraphImageUrl: "https://opengraph.githubassets.com/508041fd8c1bd64418f78f14c3256ab89f12718eabbc295c21a97e11b2204d13/chrisweb/rehype-github-alerts"
fundingLinks: ["GITHUB:https://github.com/chrisweb", "BUY_ME_A_COFFEE:https://buymeacoffee.com/chriswwweb"]
discussionCount: 8
---

# rehype-github-alerts

> **Important**
>
> **A beta of version 5 is available**, please help test it: `npm i rehype-github-alerts@beta --save-exact`  
> Read the [release notes](https://github.com/chrisweb/rehype-github-alerts/releases/tag/5.0.0-beta.0) to see what changed and the [migration chapter](https://github.com/chrisweb/rehype-github-alerts/blob/beta/README.md#migrating-from-v4-to-v5) to find out if it affects your project.

## Introduction

rehype plugin to create alerts (admonitions/callouts), mimicking the way alerts get rendered on github.com (based on this [GitHub community "Alerts" discussion](https://github.com/orgs/community/discussions/16925)), currently 5 types of alerts are supported:

> **Note**
>
> Highlights information that users should take into account, even when skimming.

> **Tip**
>
> Optional information to help a user be more successful.

> **Important**
>
> Crucial information necessary for users to succeed.

> **Warning**
>
> Critical content demanding immediate user attention due to potential risks.

> **Caution**
>
> Negative potential consequences of an action.

the markdown syntax for the 5 examples above is as follows:
