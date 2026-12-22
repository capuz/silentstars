---
repo: "webfrogs/beap"
name: "beap"
description: "Linux transparent proxy helper"
readmeQualityOk: true
url: "https://github.com/webfrogs/beap"
language: "C"
languages: ["C"]
languagePcts: [99]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-28T07:50:10Z"
lastCommitAt: "2026-12-22T08:52:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 20
maintainers: ["webfrogs"]
openGraphImageUrl: "https://opengraph.githubassets.com/e8736cd0c702f4066b975d90d6bdeeeec55a770177257d06e66f7856e5ff3a67/webfrogs/beap"
---

# beap

`beap` means 'Bpf Enhanced Auto Proxy' and is pronounced like "Beep": short,
sharp, and compact.

`beap` is a Linux transparent proxy helper that redirects selected local TCP
connections to a SOCKS5 proxy with cgroup eBPF and a small Go relay.

The current implementation:

- loads cgroup eBPF programs for the selected workload
- selects processes by Linux task command name
- redirects matching IPv4 TCP `connect(2)` calls to a local transparent proxy
  listener
- records the original destination in eBPF maps
- exposes that destination to the Go relay through `SO_ORIGINAL_DST`
- connects to the original destination through a SOCKS5 proxy

## Status

This project is under active development. Configuration file parsing is not
implemented yet; the runtime values are currently defined in
`config/config.go`.

Default values:

```text
transparent proxy port: 2089
SOCKS5 proxy:           127.0.0.1:1092
```

Select traffic with either one or more `--program` flags or a single `--cgroup`
path. Program names are matched against `task comm`, which is limited to 15 bytes.
