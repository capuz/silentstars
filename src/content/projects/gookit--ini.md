---
repo: "gookit/ini"
name: "ini"
description: "📝 Go INI config management. support multi file load, data override merge. parse ENV variable, parse variable reference. Dotenv file parse and loader. INI配置读取管理，支持多文件加载，数据覆盖合并, 解析ENV变量, 解析变量引用。DotEnv 解析加载"
readmeQualityOk: true
url: "https://github.com/gookit/ini"
homepage: "https://pkg.go.dev/github.com/gookit/ini/v2"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["ini", "ini-parser", "ini-config", "config", "configuration", "dotenv", "dotenv-loader", "environment", "configuration-management", "environment-variables"]
stars: 86
forks: 30
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 20
recentReleases: 0
createdAt: "2018-07-18T06:16:28Z"
lastCommitAt: "2026-12-29T14:35:53Z"
lastReleaseAt: "2020-09-21T10:21:58Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 52
maintainers: ["inhere", "phanthaiduong22", "Muneer320"]
openGraphImageUrl: "https://opengraph.githubassets.com/78d36e537bbc6c33bcd6b6a9395ce24551f5394c1473e20fec362d40d5753edc/gookit/ini"
---

# INI

`INI` contents parser by Golang, `INI` config data management.

> **[中文说明](https://github.com/gookit/ini/blob/HEAD/README.zh-CN.md)**

## Features

- Easy to use(get: `Int` `Int64` `Bool` `String` `StringMap` ..., set: `Set`)
- Support multi file, data load
- Support for decode data to struct
- Support for encode data to INI content
  - Comments, environment variables, etc. are reverted
- Support data override merge
- Support parse ENV variable
- Support comments start with  `;` `#`, multi line comments `/* .. */`
- Support multi line value with `"""` or `'''`
- Complete unit test(coverage > 90%)
- Support variable reference, default compatible with Python's configParser format `%(VAR)s`

### [Parser](https://github.com/gookit/ini/blob/HEAD/parser)

Package `parser` is a Parser for parse INI format content to golang data

With `parser.IgnoreCase` and `parser.WithDefSection("Main")`, `p.Decode(&cfg)`
maps a leading `Port = 80` to `cfg.Port` in both lite and full modes. In full mode,
`parser.NoDefSection` also puts `"port"` at the top level of `p.FullData()`.
