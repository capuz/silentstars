---
repo: "zafnz/jqweb"
name: "jqweb"
description: "Turn JSON into an interactive webpage with one pipe. With tree navigation, search, and jq-style queries, it makes large JSON documents easier to explore, especially when you do not already know the path to the value you need."
readmeQualityOk: true
url: "https://github.com/zafnz/jqweb"
homepage: "https://jqweb.io/"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [67, 23]
topics: ["cli", "jq", "json", "json-data", "json-server", "command-line", "kubectl"]
stars: 13
forks: 2
openIssues: 4
closedIssues: 33
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-01T17:02:52Z"
lastCommitAt: "2026-12-20T09:38:24Z"
lastReleaseAt: "2026-09-12T09:57:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 49
maintainers: ["zafnz", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1353822044/a6667efe-dcd0-4877-9728-494ab3dac782"
---

**jqweb** turns JSON into an interactive webpage with one pipe. Run
`cat data.json | jqweb -O` and it opens locally in your browser as a navigable
tree with instant text search and jq-style queries—no upload and no server to
configure.

```bash
$ kubectl get pods -o json | jqweb -O
```
[Try the live demo](https://jqweb.io/k8s.html).

## Install

    brew install zafnz/tap/jqweb              # macOS, Linux
    winget install zafnz.jqweb                # Windows
    go install github.com/zafnz/jqweb@latest  # with Go installed

On Debian and Ubuntu:

    echo 'deb [trusted=yes] https://apt.fury.io/zafnz/ /' | sudo tee /etc/apt/sources.list.d/jqweb.list
    sudo apt update && sudo apt install jqweb

On Fedora and RHEL:

    printf '[jqweb]\nname=jqweb\nbaseurl=https://yum.fury.io/zafnz/\nenabled=1\ngpgcheck=0\n' | sudo tee /etc/yum.repos.d/jqweb.repo
    sudo dnf install jqweb

With Scoop on Windows:

    scoop bucket add zafnz https://github.com/zafnz/scoop-bucket
    scoop install jqweb

On Linux or macOS without Homebrew, this puts the latest release in
`~/.local/bin`:

    curl -fsSL https://raw.githubusercontent.com/zafnz/jqweb/main/install.sh | sh
