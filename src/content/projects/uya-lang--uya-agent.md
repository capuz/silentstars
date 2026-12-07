---
repo: "uya-lang/uya-agent"
name: "uya-agent"
description: "A static binary under 10 MB is the entire programming agent. It is also compatible with the deepseek harness ecosystem."
originalDescription: "一个不足10MB 的静态二进制，就是整个编程 agent。还兼容deepseek harness生态"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/uya-lang/uya-agent"
homepage: "https://uya-lang.github.io/uya-agent/"
language: "Shell"
languages: ["Shell", "Makefile"]
languagePcts: [57, 34]
topics: ["agent", "uya"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-10-03T09:15:41Z"
lastCommitAt: "2026-12-07T12:34:06Z"
lastReleaseAt: "2026-12-05T08:34:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["funnywwh"]
openGraphImageUrl: "https://opengraph.githubassets.com/b950b311620936770dae24e8c36b12d9b4659284023c8bddb01869e3b8bc6edd/uya-lang/uya-agent"
---

# uya-agent — a 9 MB static binary that is the entire programming agent

Give it one sentence and it reads files, edits files, and runs commands on its own, looping through multiple turns until it reaches a conclusion.
**One file is everything**: a full-screen TUI, a browser interface, a kernel sandbox (bwrap), and built-in TLS. `scp` it to any x86-64 Linux machine and it runs directly. **No node, no python, no glibc, and no container are needed** (`readelf -lW` shows no `PT_INTERP`, and `readelf -dW` shows no `NEEDED`).

```bash
# Get a single binary from the release page (or git clone, then make build)
curl -fsSL https://raw.githubusercontent.com/uya-lang/uya-agent/main/install.sh | sh
~/.local/bin/uya-agent --tui-demo     # Take a look at the interface first (no network, no key needed)
~/.local/bin/uya-agent "Change the greeting in hello.uya to Hello, uya!"
```
