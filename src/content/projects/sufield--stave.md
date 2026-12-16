---
repo: "sufield/stave"
name: "stave"
description: "Stave finds compound attack paths that single-resource scanners miss. AWS security findings from configuration snapshots without any credentials."
readmeQualityOk: true
url: "https://github.com/sufield/stave"
homepage: "https://www.systeminvariant.dev/"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["aws-s3", "ci-cd", "cicd", "compliance", "compliance-automation", "cyber-security", "cybersecurity", "cybersecurity-tools", "hippa", "security"]
stars: 45
forks: 3
openIssues: 0
closedIssues: 48
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-06T15:28:41Z"
lastCommitAt: "2026-12-16T14:41:54Z"
lastReleaseAt: "2026-11-06T12:56:12Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 51
maintainers: ["github-actions[bot]", "sufield"]
openGraphImageUrl: "https://opengraph.githubassets.com/104031c52a03a594f6769612bef77be43b7b7b3559c363fd8ae9d19ef1323f8c/sufield/stave"
---

# Stave

Open-source cloud configuration verifier. Proves your AWS
configuration is correct instead of searching for what's wrong. It works
offline without any credentials.

[Documentation](https://github.com/sufield/stave/blob/HEAD/docs/README.md) ·
[Control Reference](https://github.com/sufield/stave/blob/HEAD/docs/controls/reference.md) ·
[Command Reference](https://github.com/sufield/stave/blob/HEAD/docs/command-reference.md) ·
[How-to Guides](https://github.com/sufield/stave/blob/HEAD/docs/how-to/README.md) ·
[Integrations](https://github.com/sufield/stave/blob/HEAD/internal/integrations/README.md)

## Install

```bash
go install github.com/sufield/stave/cmd/stave@latest
```

Or build from source:

```bash
git clone https://github.com/sufield/stave.git && cd stave && make build
```

### Setup with [mise](https://mise.jdx.dev/)

mise installs the exact Go and golangci-lint versions pinned in [`mise.toml`](https://github.com/sufield/stave/blob/HEAD/mise.toml).

```bash
curl https://mise.run | sh
echo 'eval "$(~/.local/bin/mise activate zsh)"' >> ~/.zshrc && exec zsh

git clone https://github.com/sufield/stave.git && cd stave
mise install
make build
```
