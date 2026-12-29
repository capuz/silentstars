---
repo: "OpenRouterLabs/ori-releases"
name: "ori-releases"
description: "Ori CLI release repo"
readmeQualityOk: true
url: "https://github.com/OpenRouterLabs/ori-releases"
language: "MDX"
languages: ["MDX"]
languagePcts: [100]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-07T22:23:40Z"
lastCommitAt: "2026-12-29T17:48:10Z"
lastReleaseAt: "2026-06-25T14:39:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 46
maintainers: ["ori-release-publisher[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0060225bfcfa438a53941fc57117f086d0355d2867f42ec33de94dae0db239de/OpenRouterLabs/ori-releases"
---

# ori-releases

Release artifacts for [Ori](https://openrouter.ai/labs/ori), OpenRouter's CLI for working with projects you already have.

Ori's release workflow publishes the executables, installer, checksums, and source archives here. Development happens in a separate repository.

## Install

```sh
curl -fsSL https://openrouter.ai/labs/ori/install.sh | bash
```

The installer picks the executable for your platform, verifies it against `SHA256SUMS`, and installs it to `~/.local/bin`. Set `ORI_INSTALL_DIR` to install somewhere else:

```sh
ORI_INSTALL_DIR=/usr/local/bin curl -fsSL https://openrouter.ai/labs/ori/install.sh | bash
```

Bun is not required. The executables are standalone.

Once installed, `ori update` moves you to the newest release.

Reviewed release notes are available as [JSON](https://github.com/OpenRouterLabs/ori-releases/blob/HEAD/changelog.json) and [MDX](https://github.com/OpenRouterLabs/ori-releases/blob/HEAD/changelog.mdx) on the main branch. Notes can arrive after a binary ships.
