---
repo: "galfrevn/typ0"
name: "typ0"
description: "On a mission to build the world's smallest and fastest terminal coding agent."
readmeQualityOk: true
url: "https://github.com/galfrevn/typ0"
homepage: "https://typ0.sh"
language: "C"
languages: ["C", "TypeScript"]
languagePcts: [54, 31]
topics: ["ai", "ai-agent", "blood", "cli", "coding-agent", "harness", "lightweight"]
stars: 52
forks: 5
openIssues: 1
closedIssues: 7
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-12-23T17:56:46Z"
lastCommitAt: "2026-12-26T17:47:07Z"
lastReleaseAt: "2026-12-26T15:59:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 44
maintainers: ["galfrevn"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1509038481/088f6c6c-92c4-48b9-a4c1-e8e898fcfb43"
---

# [](https://typ0.sh)

  Try several fixes in parallel and review the first patch that passes your tests.

  We're looking for <a href="#contribute">contributors</a> and <a href="#sponsor">sponsors</a>.

## Install

```sh
curl -fsSL https://typ0.sh/install.sh | sh
```

The [installer](https://github.com/galfrevn/typ0/blob/HEAD/tools/install.sh) puts the latest release in `~/.local/bin`. Make sure that directory is on your `PATH`. Supported platforms are Apple silicon with macOS 15 or later and Linux x86_64 or arm64 with glibc and libcurl. Run `typ0 upgrade` to update.

## Quick start

```sh
cd your-project
typ0
```

Choose a provider on first launch. Try asking **“Find where this project handles expired sessions and show me the tests.”**

Use `@` to add a file, `!` to run a command, `/help` to explore and `Ctrl+D` to leave. Run `typ0 -c` to continue later.

### Connect a model

Open `/connect` to switch between [Vercel AI Gateway](https://vercel.com/ai-gateway), OpenAI, Anthropic, Google, xAI, DeepSeek, Mistral, OpenRouter and Groq. For local models, choose Ollama or LM Studio.
