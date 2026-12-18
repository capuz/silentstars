---
repo: "nutria-lang/nutriac"
name: "nutriac"
description: "Nutria is a modern programming language. It inherits best ideas from strongly-typed languages like Go as well as dynamic, interpreted languages like Python. It helps you to think clearly and express ideas as fast as possible with well-curated safety measures to avoid common bugs. We promise you will smile while using Nutria :)"
readmeQualityOk: true
url: "https://github.com/nutria-lang/nutriac"
homepage: "https://nutrialang.org"
language: "Go"
languages: ["Go"]
languagePcts: [86]
topics: ["interpreted-programming-language", "interpreter", "programming-language", "go"]
stars: 6
forks: 0
openIssues: 5
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2025-07-02T23:39:56Z"
lastCommitAt: "2026-12-18T05:43:10Z"
lastReleaseAt: "2026-12-08T07:33:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 79
maintainers: ["narenaryan"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa95f3953f10aeb6c6f8cb3bb654b978f17eed9ba1f2b18a045f7fe4e282614e/nutria-lang/nutriac"
---

Write clear, deterministic algorithms, command-line tools, and state machines.
With no global variables, read-only record fields, explicit Result matching,
and bounded execution, Nutria makes program behavior easier to reason about.

Nutria pairs Python-style dynamic values with Go-style packages. Start with a
script to clean logs or summarize a report, then use tests, diagnostics, and
the formatter when it becomes a tool your team relies on.

## A small script that does something

This cleans up a pipe-delimited log line without dropping empty fields:

```text
pkg main

import (
    io/text
    collections/list
)

fun Main() {
    let cleaned = []
    for field := text.Split(" WARN |   | request timed out | ", "|") {
        list.Append(cleaned, text.TrimSpace(field))
    }
    Println(text.Join(cleaned, "|"))
}
```

```text
WARN||request timed out|
```

[Run and test the log cleanup example in the Playground](https://play.nutrialang.org/?example=log_cleanup).

## Run it locally

### Homebrew

Install with the [Nutria tap](https://github.com/nutria-lang/brew) on macOS or
Linux (ARM64 and x86-64):
