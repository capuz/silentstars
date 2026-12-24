---
repo: "kanyun-inc/octo-cli"
name: "octo-cli"
description: "Octopus Observability CLI — logs, alerts, traces, metrics and more"
originalDescription: "Octopus Observability CLI — logs, alerts, traces, metrics and more"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/kanyun-inc/octo-cli"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 13
forks: 2
openIssues: 13
closedIssues: 1
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-03-30T11:00:23Z"
lastCommitAt: "2026-12-24T10:47:36Z"
lastReleaseAt: "2026-06-30T11:35:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 41
maintainers: ["wolfxiaozhai", "github-actions[bot]", "longger-kanyun"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3885df5a757c1fcb08747cd3b60223618276376441178d88f87772880daef50/kanyun-inc/octo-cli"
---

## A real troubleshooting session

You notice an unusually high number of fetch requests for a project on the Octopus RUM page, and paste the URL as-is into the Agent:

```text
> Help me look at the data on this page
> https://octopus.zhenguanyu.com/#/rum-explorer?env=test&rumExplorerQuery=
> ei81ddb36uku%20AND%20resource.type%20%3D%20fetch&rumExplorerQueryEventType=
> resource&rumExplorerSelectedApplication=rush-app&time=1d
```

The Agent parses the URL parameters, converts them into an octo-cli command, and counts request frequency:

```bash
$ npx octo-cli rum list -e test \
    -q "application.name = rush-app AND resource.type = fetch AND ei81ddb36uku" \
    -l 1d -n 500 -o json \
    | jq '.rumItems[].event.resource.url' | sort | uniq -c | sort -rn | head -10

     41 "GET /api/ai-stream-v2?projectId=ei81ddb36uku&..."
     38 "GET /api/ai-stream/heart?projectId=ei81ddb36uku"
     37 "POST /api/chat/ei81ddb36uku/.../generate-title"
      8 "POST /api/chat/ei81ddb36uku/conversations/..."
      4 "GET /api/projects"
      3 "GET /api/version/list"
#    ^^^ three endpoints at 40 requests vs. 3-8 for normal requests, clearly abnormal
```
