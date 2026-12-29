---
repo: "joaodrp/gelf-formatter"
name: "gelf-formatter"
description: "GELF formatter for the Python standard library logging module."
readmeQualityOk: true
url: "https://github.com/joaodrp/gelf-formatter"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["python", "logging", "gelf", "graylog", "formatter", "log"]
stars: 10
forks: 6
openIssues: 1
closedIssues: 6
watchers: 1
contributors: 5
recentReleases: 2
createdAt: "2019-05-02T19:56:29Z"
lastCommitAt: "2026-12-29T11:29:04Z"
lastReleaseAt: "2026-12-29T11:29:09Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 57
maintainers: ["joaodrp", "dependabot[bot]", "musesing6-dot"]
openGraphImageUrl: "https://opengraph.githubassets.com/4894570e237dacbed5df53345c7f1390110d897cc88d8248585d9315480927ad/joaodrp/gelf-formatter"
---

---

## Motivation

There are several packages available providing *handlers* for the standard library logging module that can send application logs to [Graylog](https://www.graylog.org/) over TCP/UDP/HTTP ([py-gelf](https://pypi.org/project/pygelf/) is a good example). Although these can be useful, it's not ideal to make an application performance dependent on network requests just for the purpose of delivering logs.

Alternatively, one can simply log to a file or `stdout` and have a collector (like [Fluentd](https://www.fluentd.org/)) processing and sending those logs *asynchronously* to a remote server (and not just to Graylog, as GELF can be used as a generic log format), which is a common pattern for containerized applications. In a scenario like this all we need is a GELF logging *formatter*.

## Features

- Support for arbitrary additional fields
- Support for including reserved [`logging.LogRecord`](https://docs.python.org/3/library/logging.html#logrecord-attributes) attributes as additional fields
- Exceptions detection with traceback formatting
- Full type annotations (PEP 561 compatible)
- Zero dependencies and tiny footprint
