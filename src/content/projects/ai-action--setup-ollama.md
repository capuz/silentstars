---
repo: "ai-action/setup-ollama"
name: "setup-ollama"
description: "🦙 Set up GitHub Actions with Ollama CLI."
readmeQualityOk: true
url: "https://github.com/ai-action/setup-ollama"
homepage: "https://github.com/marketplace/actions/setup-ollama"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["llm", "ollama", "ai", "binary", "cli", "github-action", "github-actions", "setup-cli", "large-language-models", "nodejs"]
stars: 17
forks: 1
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-02-20T00:07:32Z"
lastCommitAt: "2026-12-17T05:33:13Z"
lastReleaseAt: "2025-04-08T01:58:51Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 71
maintainers: ["github-actions[bot]", "dependabot[bot]", "remarkablemark"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d724931da006fd7afc5ac23eea2c1ecfeca9fbadc635031ae09a525f07c2738/ai-action/setup-ollama"
fundingLinks: ["GITHUB:https://github.com/remarkablemark", "PATREON:https://patreon.com/remarkablemark", "KO_FI:https://ko-fi.com/remarkablemark", "LIBERAPAY:https://liberapay.com/remarkablemark", "BUY_ME_A_COFFEE:https://buymeacoffee.com/remarkablemark", "THANKS_DEV:https://thanks.dev/u/gh/remarkablemark"]
discussionCount: 0
---

# setup-ollama

🦙 Set up GitHub Actions workflow with [Ollama](https://github.com/ollama/ollama).

## Quick Start

```yaml
# .github/workflows/ollama.yml
name: ollama
on: push
jobs:
  ollama:
    runs-on: ubuntu-latest
    steps:
      - name: Setup Ollama
        uses: ai-action/setup-ollama@v2

      - name: Run model
        run: ollama run gemma4:e2b 'What model are you?'
```

## Usage

Install Ollama:

```yaml
- uses: ai-action/setup-ollama@v2
```

Run a prompt against a [model](https://ollama.com/library):

```yaml
- run: ollama run gemma4 "What's a large language model?"
```

Cache the model to speed up CI:

```yaml
- uses: actions/cache@v6
  with:
    path: ~/.ollama
    key: ${{ runner.os }}-ollama

- run: ollama run gemma4 'Define cache'
```

See [action.yml](https://github.com/ai-action/setup-ollama/blob/HEAD/action.yml).

## Inputs

### `version`

**Optional**: The CLI [version](https://github.com/ollama/ollama/releases). Defaults to [`0.40.23`](https://github.com/ollama/ollama/releases/tag/v0.40.23):

```yaml
- uses: ai-action/setup-ollama@v2
  with:
    version: 0.40.23
```

### `name`

**Optional**: The CLI name. Defaults to `ollama`:
