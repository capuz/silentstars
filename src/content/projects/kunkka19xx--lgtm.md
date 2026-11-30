---
repo: "kunkka19xx/lgtm"
name: "lgtm"
description: "Read what your agent wrote before you say LGTM. A fast TUI in Zig for reviewing code with vim motions."
readmeQualityOk: true
url: "https://github.com/kunkka19xx/lgtm"
homepage: "https://noah-code.com/docs/lgtm"
language: "Zig"
languages: ["Zig"]
languagePcts: [98]
topics: ["agent", "agentic-ai", "agentic-workflow", "agents", "claude-code", "cli", "cli-tool", "codex", "developer-tools", "tmux"]
stars: 75
forks: 7
openIssues: 6
closedIssues: 10
watchers: 0
contributors: 5
recentReleases: 7
createdAt: "2026-08-26T02:01:17Z"
lastCommitAt: "2026-10-22T15:23:35Z"
lastReleaseAt: "2026-10-22T15:07:57Z"
status: "quiet"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 39
maintainers: ["kunkka19xx", "sanglam2806", "LuckTerence"]
openGraphImageUrl: "https://opengraph.githubassets.com/d12b0058ebecb8d4d147a2d3835274344ea4809363c63211e19bae4268fe994f/kunkka19xx/lgtm"
---

# lgtm

```
██╗      ██████╗ ████████╗███╗   ███╗
██║     ██╔════╝ ╚══██╔══╝████╗ ████║
██║     ██║  ███╗   ██║   ██╔████╔██║ 👍
██║     ██║   ██║   ██║   ██║╚██╔╝██║
███████╗╚██████╔╝   ██║   ██║ ╚═╝ ██║
╚══════╝ ╚═════╝    ╚═╝   ╚═╝     ╚═╝
```

**Read what your agent wrote - before you say LGTM.**

A terminal diff reviewer for agentic coding. It runs in a pane beside your
agent, shows what changed as it changes, and lets you point at exact lines when
you reply.

**You keep your editor, and review code with vim motions.**

https://github.com/user-attachments/assets/0eb27774-9c64-43c2-ba22-b392fb58c734

- _Side-by-side diff view_

> It began a long time ago as a Go tool for reading diffs in a terminal.
> This is a rewrite in Zig, rebuilt around a coding agent rather than a person:
> the diff re-renders as the agent writes, references go straight to its input, and
> comments follow the code when it rewrites the file underneath them. The loop works end to end.
