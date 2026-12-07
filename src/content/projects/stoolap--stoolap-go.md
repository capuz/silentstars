---
repo: "stoolap/stoolap-go"
name: "stoolap-go"
description: "Stoolap Go Bindings"
readmeQualityOk: true
url: "https://github.com/stoolap/stoolap-go"
homepage: "https://stoolap.io"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["database", "driver", "go", "sql"]
stars: 24
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-03-11T06:27:18Z"
lastCommitAt: "2026-12-07T10:31:45Z"
lastReleaseAt: "2026-11-22T21:21:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 48
maintainers: ["semihalev", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f40677c0191893846bd98027fd950c083aec26e69cbdac18f57963147e5a264/stoolap/stoolap-go"
---

# stoolap-go

Go driver for [Stoolap](https://github.com/stoolap/stoolap), a high-performance embedded SQL database built in pure Rust with MVCC transactions, columnar storage, cost-based optimizer, time-travel queries, parallel execution, and native vector search.

Two driver implementations:

| | Native Driver | WASM Driver |
|---|---|---|
| **Package** | `github.com/stoolap/stoolap-go` | `github.com/stoolap/stoolap-go/wasm` |
| **CGO required** | No (`CGO_ENABLED=0` works) | No (pure Go) |
| **Dependencies** | Shared library (.dylib/.so/.dll) | Single .wasm file (5 MB) |
| **Threading** | Full (parallel queries) | Single-threaded |
| **File persistence** | Yes | Yes (via WASI) |
| **Cross-compile** | Anywhere Go compiles | Anywhere Go compiles |
| **Best for** | Production, max throughput | Portability, zero native dependencies |

Both drivers provide:
- **Direct API** for maximum performance and control
- **`database/sql`** driver for standard Go database access

## Native Driver

The native driver loads `libstoolap` at runtime via direct ABI calls. No C compiler or CGO needed.

### Requirements

- Go 1.25+

### Installation

```bash
go get github.com/stoolap/stoolap-go
```
