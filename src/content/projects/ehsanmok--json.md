---
repo: "ehsanmok/json"
name: "json"
description: "High-performance JSON library for Mojo🔥 with GPU acceleration"
readmeQualityOk: true
url: "https://github.com/ehsanmok/json"
homepage: "https://ehsanmok.github.io/json"
language: "Mojo"
languages: ["Mojo"]
languagePcts: [97]
topics: ["cpu", "gpu", "json", "mojolang", "performant"]
stars: 37
forks: 5
openIssues: 1
closedIssues: 5
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-09T05:00:18Z"
lastCommitAt: "2026-12-29T17:37:50Z"
lastReleaseAt: "2026-08-11T18:39:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 54
maintainers: ["ehsanmok", "winding-lines"]
openGraphImageUrl: "https://opengraph.githubassets.com/736d9bbca23a61b38ad7f3ade39b80eb2503ced543ab5ce9c44b79064102a815/ehsanmok/json"
---

```mojo
from json import dumps, loads

def main() raises:
    var data = loads('{"name": "Alice", "scores": [95, 87, 92]}')
    print(data["name"].string_value())
    print(data["scores"][0].int_value())
    print(dumps(data, indent="  "))
```

```text
Alice
95
{
  "name": "Alice",
  "scores": [
    95,
    87,
    92
  ]
}
```

## What json is

`json` parses, writes, queries and validates JSON in Mojo. The default CPU parser is written in Mojo; the simdjson FFI shim is opt-in, and so is GPU parsing on NVIDIA, AMD and Apple Metal. Every backend produces the same tape-backed `Document`, so `Value` access, mutation, JSONPath, JSON Patch and Schema validation behave the same however the bytes arrived.
