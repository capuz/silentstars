---
repo: "picatz/openai"
name: "openai"
description: "🤖 CLI for OpenAI"
readmeQualityOk: true
url: "https://github.com/picatz/openai"
homepage: "https://pkg.go.dev/github.com/picatz/openai"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["go", "openapi", "cli"]
stars: 41
forks: 4
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2023-01-11T03:33:09Z"
lastCommitAt: "2026-12-20T14:58:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 59
maintainers: ["picatz", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ebc2fb5c6483f3ecf734f50242500e4f6072146f235e1827f40bc9dfa7a5d7e/picatz/openai"
---

# OpenAI [](https://pkg.go.dev/github.com/picatz/openai) [](https://opensource.org/licenses/MPL-2.0)

An unofficial community-maintained OpenAI CLI and Go wrapper for the Codex CLI.

For general API scripting, see the [official OpenAI CLI](https://developers.openai.com/api/docs/libraries/openai-cli). This project focuses on interactive chat with local history and a [Go wrapper for Codex](https://github.com/picatz/openai/blob/HEAD/codex/README.md). Both CLIs install an executable named `openai` and use different command syntax.

## Install

Use `openai --version` to confirm which CLI is on your PATH. `openai version -o json` reports the module, version, available revision, Go runtime and target platform without reading API credentials.

Requires Go 1.27.1 or newer. If you want this project to provide the `openai` command, run

```sh
go install github.com/picatz/openai/cmd/openai@latest
```

If you already use the official CLI, build this one under a separate name from a checkout of this repository. Substitute `./picatz-openai` for `openai` in the examples below.

```sh
go build -o ./picatz-openai ./cmd/openai
./picatz-openai chat --temporary
```
