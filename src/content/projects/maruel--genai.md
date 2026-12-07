---
repo: "maruel/genai"
name: "genai"
description: "The opinionated high performance professional-grade AI package for Go"
readmeQualityOk: true
url: "https://github.com/maruel/genai"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["ai", "correctness", "go", "llm", "performance"]
stars: 34
forks: 3
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-03-06T14:30:46Z"
lastCommitAt: "2026-12-07T03:45:14Z"
lastReleaseAt: "2026-05-16T02:09:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["maruel", "EliRibble", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e63f3605b88273e2bb53bbc07c434e32c5ca3a690d1a5b2c156bed8c4a7f6dc/maruel/genai"
---

# genai

The opinionated high performance professional-grade AI package for Go.

genai is _intentional_. Curious why it was created? See the release announcement at
[maruel.ca/post/genai-v0.1.0](https://maruel.ca/post/genai-v0.1.0).

## Features

- **Full functionality**: Full access to each backend-specific functionality.
  Access the raw API if needed with full message schema as Go structs.
- **Tool calling via reflection**: Tell the LLM to call a tool directly, described as a Go
  struct. No need to manually fiddle with JSON.
- **Native JSON struct serialization**: Pass a struct to tell the LLM what to
  generate, decode the reply into your struct. No need to manually fiddle with
  JSON. Supports required fields, enums, descriptions, etc. You can still fiddle if you want to. :)
- **Decision inference**: Ask typed questions about text or JSON state through `Provider.SystemOne()`.
  TypeSafe's Jev, Cloudflare's CLEF and CLEF-Flash, and local llama.cpp decision models share
  `genai.Questions` and `genai.Answers` maps with dynamic names and typed values.
  Document support depends on the provider and model.
