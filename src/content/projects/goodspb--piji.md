---
repo: "goodspb/piji"
name: "piji"
description: "A coding agent for the terminal and the Java libraries it is built from, modeled on Pi. Single native binary via GraalVM."
readmeQualityOk: true
url: "https://github.com/goodspb/piji"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["agent-framework", "ai-agent", "anthropic", "cli", "coding-agent", "graalvm", "java", "java21", "llm", "native-image"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-17T08:39:15Z"
lastCommitAt: "2026-12-22T08:39:11Z"
lastReleaseAt: "2026-12-19T15:27:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 43
maintainers: ["goodspb"]
openGraphImageUrl: "https://opengraph.githubassets.com/8021435559aeaed957721c92e8dd079ec1522e41cd24c97be37b33daafc27562/goodspb/piji"
---

# piji

A coding agent for the terminal, and the Java libraries it is built from.

piji follows the design of [Pi](https://github.com/earendil-works/pi): a small, readable agent loop, four core
tools (`read`, `write`, `edit`, `bash`), sessions saved as a tree you can branch and resume, and a streaming LLM
API with several providers. It is written in Java 21 with few dependencies and ships as a single native binary
built with GraalVM.

> **Status:** early. The interactive mode, sessions and the native build work; context compaction, skills, more
> providers and extensions are still to come. Expect breaking changes.

## Install

With Homebrew (macOS arm64, Linux x64 and arm64):

```sh
brew install goodspb/tap/piji
```

Or download a binary from [Releases](https://github.com/goodspb/piji/releases). Each release also has
`piji-<version>-jvm.zip`, which runs anywhere with Java 21 or newer: unzip it and run `bin/piji`.

## Set up a model

piji reads API keys from environment variables named after the provider:

```sh
export ANTHROPIC_API_KEY=...   # or OPENAI_API_KEY, GEMINI_API_KEY, DEEPSEEK_API_KEY, ...
```

You can also store keys in `~/.piji/auth.json`:
