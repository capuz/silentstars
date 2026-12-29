---
repo: "localit-io/tiktoken-go"
name: "tiktoken-go"
description: "go version of tiktoken"
readmeQualityOk: true
url: "https://github.com/localit-io/tiktoken-go"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["go", "openai", "tiktoken", "tokenizer", "golang", "chatgpt", "gpt-4o", "gpt-5", "bpe"]
stars: 7
forks: 0
openIssues: 3
closedIssues: 1
watchers: 1
contributors: 12
recentReleases: 2
createdAt: "2025-05-10T23:01:31Z"
lastCommitAt: "2026-12-29T00:12:11Z"
lastReleaseAt: "2026-12-26T22:10:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 39
maintainers: ["kuzminT"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3164736aa9b92a2704c34d8187b4174aed29d807f4a08d1d7ca6fd7588503f4/localit-io/tiktoken-go"
discussionCount: 0
---

# tiktoken-go

[简体中文](https://github.com/localit-io/tiktoken-go/blob/HEAD/README_zh-hans.md)

A fast BPE tokeniser for OpenAI models in Go: a port of the original [tiktoken](https://github.com/openai/tiktoken).

- Supports the GPT-5 family by name, including `gpt-5.1`, `gpt-5.2`, `gpt-5-codex` and dated versions.
- Encodes long text without breaks, such as Chinese without spaces, up to 200x faster than the library it is based on
  ([benchmark](https://github.com/localit-io/tiktoken-go/blob/HEAD/doc/benchmark_result.md#long-pieces-heap-based-merge)).
- Doesn't cache failed downloads of encoding files.

## Origin

This project started from [pkoukk/tiktoken-go](https://github.com/pkoukk/tiktoken-go) and has been developed
independently since July 2025. Thanks to its author and contributors.

### Moving from pkoukk/tiktoken-go

For most projects it is enough to change the import path from `github.com/pkoukk/tiktoken-go` to
`github.com/localit-io/tiktoken-go`. The exported functions and types are the same. The constants with file addresses have other names: `Cl100kBaseURL` is `Cl100kBasePath` here, and so on. `BpeBaseURL` was removed.
