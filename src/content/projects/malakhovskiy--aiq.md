---
repo: "malakhovskiy/aiq"
name: "aiq"
description: "Ask an AI model from the terminal, in one line. A dependency-free CLI for any OpenAI-compatible chat endpoint."
readmeQualityOk: true
url: "https://github.com/malakhovskiy/aiq"
homepage: "https://github.com/malakhovskiy/aiq#readme"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai", "cli", "command-line", "llm", "openai", "python", "terminal", "vllm"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-14T20:01:31Z"
lastCommitAt: "2026-12-29T05:36:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 20
maintainers: ["malakhovskiy"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b7c94c5441629af83ddd24b2c5306be066387fa158f83876e2a947006772bca/malakhovskiy/aiq"
---

# aiq

Ask an AI model from the terminal, in one line.

```console
$ aiq 'how do I watch a markdown file?'

Answer:

    less README.md      # page through it
    glow README.md      # rendered, with colours
    bat README.md       # syntax highlighted
```

`aiq` is a single-purpose command line tool: it sends your question to any
OpenAI-compatible chat endpoint and prints the answer as it arrives. It has no
dependencies beyond the Python standard library, no daemon, no telemetry and no
account of its own — it uses the provider and the key you configure.
