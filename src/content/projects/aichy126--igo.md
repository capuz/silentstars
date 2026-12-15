---
repo: "aichy126/igo"
name: "igo"
description: "igo is an open-source, high-performance web framework for the Go programming language."
originalDescription: "igo is an open-source, high-performance web framework for the Go programming language."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/aichy126/igo"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["gin", "go", "golang", "xorm", "httpclient", "viper"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-08-25T01:35:36Z"
lastCommitAt: "2026-12-15T15:08:19Z"
lastReleaseAt: "2026-09-10T07:00:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 38
maintainers: ["aichy126", "miaomiao99"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1540214215d86bf7036aa4593901c499d2fd44941e204afddf2337a721890cf/aichy126/igo"
---

# IGo [](https://goreportcard.com/report/github.com/aichy126/igo) [](https://golang.org/) 

A golang web project scaffold that wraps commonly used components. After initialization through a configuration file, it can be used conveniently, avoiding the need to write initialization logic for various components every time a new project is created.

## Included Components

- `viper` github.com/spf13/viper configuration (supports files/Consul, hot reload, environment variable overrides with the `IGO_` prefix)
- `xorm` xorm.io/xorm mysql/sqlite ORM (closure transactions, ctx propagation)
- `gin` github.com/gin-gonic/gin web framework
- `pprof` net/http/pprof (enabled only in debug mode or when `local.pprof = true`)
- `zap` go.uber.org/zap log handling (supports log hooks and hot level updates)
- `context` simple wrapper (automatic traceId generation and propagation)
- `redis` github.com/redis/go-redis/v9
- `res` unified JSON response format
- `util` common functions (type conversion, pagination, etc., with zero third-party dependencies)
- `httpclient` lightweight HTTP client (ctx-first, convenient JSON methods, retries, automatic traceId propagation)
- `sso` unified login protocol…
